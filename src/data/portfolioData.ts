import {
  AchievementItem,
  CertificationItem,
  EducationTimelineMilestone,
  PortfolioConfig,
  ProjectCategory,
  ProjectItem,
  TechCategory,
  TechItem,
} from '../types/portfolio';

export const PORTFOLIO_CONFIG: PortfolioConfig = {
  workspaceName: 'DEVSPACE',
  personal: {
    name: 'Daksh Bana',
    firstName: 'Daksh',
    initials: 'DB',
    designation: 'Computer Science Engineering Student',
    greeting: "Hey, I'm Daksh.",
    headline: 'Building intelligent solutions that solve real-world problems.',
    intro:
      "I'm a Computer Science Engineering student passionate about software development, problem-solving, and building practical technology solutions. I enjoy transforming ideas into functional applications through clean code, modern technologies, and collaborative development.",
    location: 'Bengaluru, India',
    availability: 'Open to internships and opportunities',
    profileImage: '/assets/images/profile-placeholder.svg',
    profileAlt: 'Developer profile portrait placeholder for Daksh Bana',
    email: '',
    emailPlaceholder: 'Add email in src/data/portfolioData.ts',
    githubUrl: '',
    githubHandlePlaceholder: 'Add GitHub URL in portfolioData.ts',
    linkedinUrl: '',
    linkedinHandlePlaceholder: 'Add LinkedIn URL in portfolioData.ts',
    cgpa: '9.0 / 10',
    cgpaNote: 'Verify and update with latest semester transcript',
    philosophy:
      'Start from the real bottleneck experienced by the user—whether cognitive accessibility in reading, incomplete medical triage paperwork, or multi-branch operational friction—and build reliable, understandable software around measurable constraints.',
    biography: [
      'I am pursuing a Bachelor of Engineering in Computer Science Engineering in Bengaluru, focusing on full-stack web engineering and applied artificial intelligence.',
      'Across hackathon sprints and multi-module engineering projects, I have worked across React/TypeScript frontends, Python/FastAPI APIs, Firebase data models, document parsing pipelines, and simulation-driven resource allocation.',
      'I value structured architecture, clear technical documentation, collaborative problem-solving, and shipping practical software that solves concrete problems.'
    ],
    technicalInterests: [
      'Full-Stack Software Engineering',
      'Applied Generative AI & Document Intelligence',
      'Accessible Human-Centered Interfaces',
      'Reinforcement Learning & Network Simulation',
      'Data Analytics & Operational Dashboards'
    ],
    careerInterests: [
      'Software Engineering Internships',
      'Full-Stack Developer Opportunities',
      'AI-Enabled Product Engineering Teams',
      'Hackathons & Collaborative R&D'
    ],
    currentlyBuilding: {
      focus: 'Healthcare document intelligence & multi-tenant web workflows',
      activeProjectId: 'refersure',
      exploring: [
        'System Design & Modular APIs',
        'Applied Generative AI Workflows',
        'TypeScript Full-Stack Patterns',
        'Cloud-Native Deployment'
      ]
    }
  },
  education: {
    institution: 'East Point College of Engineering and Technology',
    institutionNote: 'Verify exact institution title in src/data/portfolioData.ts',
    degree: 'Bachelor of Engineering (B.E.)',
    branch: 'Computer Science Engineering',
    status: 'Currently pursuing',
    timeline: 'Undergraduate (Verify start–end years)',
    cgpa: '9.0 / 10',
    highlights: [
      'Maintaining 9.0 / 10 CGPA across Computer Science core coursework (verify latest result).',
      '1st Place winner at GCEM Hacks 4.0 (24-hour national-level hackathon).',
      '2nd Place winner at AWS Student Builder Group Hackathon, Presidency University.',
      'Completed cloud and AI foundations certifications alongside practical team builds.'
    ]
  },
  resume: {
    available: false,
    filePath: '/assets/resume.pdf',
    downloadFilename: 'Daksh_Bana_Resume.pdf',
    lastUpdatedNote: 'Place your actual PDF at public/assets/resume.pdf and set resume.available = true'
  },
  contact: {
    invitation:
      "I'm always interested in discussing software engineering internships, full-stack or AI projects, hackathons, and technical collaborations.",
    formEndpoint: ''
  }
};

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All Projects',
  'Artificial Intelligence',
  'Machine Learning',
  'Full-stack Development',
  'Web Development',
  'Data Analytics',
  'Hackathon Projects'
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'learnlens',
    title: 'LearnLens',
    shortDescription:
      'An AI-powered personalized learning assistant designed to improve reading accessibility and active learning for diverse cognitive needs.',
    thumbnail: '/assets/images/projects/learnlens.svg',
    thumbnailAlt: 'LearnLens adaptive reading and quiz workspace preview',
    screenshots: [
      {
        src: '/assets/images/projects/learnlens.svg',
        caption: 'Adaptive reader view with Dyslexia-friendly spacing, ADHD focus toggle, AI summary, and quiz card.'
      }
    ],
    status: 'Deployed',
    primaryCategory: 'Hackathon Projects',
    categories: ['Artificial Intelligence', 'Web Development', 'Hackathon Projects'],
    technologies: ['React', 'JavaScript', 'Firebase', 'AI Integrations'],
    featured: true,
    sortOrder: 1,
    problemStatement:
      'Conventional study interfaces impose dense typography and visual clutter, creating comprehension barriers for learners with dyslexia, ADHD, or reading fatigue.',
    proposedSolution:
      'Designed an adaptive learning environment combining dyslexia-friendly typography presets, a distraction-reduced ADHD focus mode, AI-generated topic summaries, and interactive recall quizzes.',
    keyFeatures: [
      'Personalized learning assistance aligned with learner reading preferences',
      'Dyslexia-friendly reading mode with improved visual hierarchy and spacing',
      'ADHD-focused workspace stripping away peripheral UI distractions',
      'AI-generated concise summaries from longer study materials',
      'Interactive comprehension quizzes for active recall'
    ],
    architectureOverview: {
      summary:
        'Client-rendered React interface backed by Firebase persistence and modular AI summarization/quiz prompts.',
      layers: [
        {
          layer: 'Presentation Layer',
          detail: 'React UI with dynamic accessibility themes, spacing presets, and distraction-free focus toggles.'
        },
        {
          layer: 'Learning Services',
          detail: 'AI prompt orchestration generating structured summaries and formative quiz items.'
        },
        {
          layer: 'Persistence & Hosting',
          detail: 'Firebase backend services paired with Vercel production deployment.'
        }
      ]
    },
    developmentProcess: [
      'Mapped core accessibility pain points for neurodivergent learners.',
      'Drafted technical specifications, component architecture, and hackathon pitch narrative.',
      'Iterated on reading controls, AI summary framing, and live deployment for judging.'
    ],
    individualContribution:
      'Authored technical specifications, system architecture, and pitch deck (2nd Place at AWS Student Builder Group Hackathon, Presidency University).',
    challengesAndSolutions: [
      {
        challenge: 'Balancing rich AI study features with minimal visual noise for ADHD focus.',
        solution: 'Isolated study modes into focused workspace states so summaries and quizzes appear progressively on demand.'
      }
    ],
    resultsAndImpact: [
      'Won 2nd Place at the AWS Student Builder Group Hackathon (Presidency University, Bengaluru).',
      'Deployed live and publicly verifiable at aws-lemon-pi.vercel.app.'
    ],
    githubUrl: '',
    liveUrl: 'https://aws-lemon-pi.vercel.app/'
  },
  {
    id: 'refersure',
    title: 'ReferSure',
    shortDescription:
      'An AI-assisted referral completeness checker built to detect missing clinical fields and elevate medical referral quality.',
    thumbnail: '/assets/images/projects/refersure.svg',
    thumbnailAlt: 'ReferSure medical referral PDF OCR scan and completeness audit preview',
    screenshots: [
      {
        src: '/assets/images/projects/refersure.svg',
        caption: 'Document parsing pipeline flagging incomplete diagnostic fields for human verification.'
      }
    ],
    status: 'In Progress',
    primaryCategory: 'Artificial Intelligence',
    categories: ['Artificial Intelligence', 'Full-stack Development'],
    technologies: ['Python', 'FastAPI', 'React', 'Firebase', 'PyMuPDF', 'OCR'],
    featured: true,
    sortOrder: 2,
    problemStatement:
      'Incomplete or inconsistently structured medical referrals cause avoidable delays in specialist triage and manual administrative follow-ups.',
    proposedSolution:
      'Built an automated document processing pipeline combining PyMuPDF text extraction, OCR fallback for scanned PDFs, structured completeness rules, and human-in-the-loop review.',
    keyFeatures: [
      'Multi-format referral PDF extraction using PyMuPDF and OCR',
      'Automated completeness checks across required patient and clinical criteria',
      'Explicit detection and flagging of missing referral information',
      'Issue classification to categorize documentation gaps',
      'Human review queue supporting clinician or coordinator sign-off'
    ],
    architectureOverview: {
      summary:
        'Decoupled React review dashboard communicating over REST with a Python FastAPI document analysis service.',
      layers: [
        {
          layer: 'Ingestion & Extraction',
          detail: 'PyMuPDF parses native PDFs while OCR handles scanned referral pages.'
        },
        {
          layer: 'Audit & Classification API',
          detail: 'FastAPI service validates required sections, detects gaps, and classifies referral issues.'
        },
        {
          layer: 'Review Interface & Storage',
          detail: 'React frontend backed by Firebase for audit status tracking and human verification.'
        }
      ]
    },
    developmentProcess: [
      'Defined typical referral completeness criteria and failure categories.',
      'Implemented FastAPI extraction endpoints handling both text-based and scanned PDFs.',
      'Built React review interface highlighting verified vs. missing fields.'
    ],
    individualContribution:
      'Designed the end-to-end full-stack architecture, PDF/OCR ingestion pipeline, and human review workflow.',
    challengesAndSolutions: [
      {
        challenge: 'Handling scanned image PDFs alongside machine-readable referral exports.',
        solution: 'Combined PyMuPDF parsing with an OCR fallback path so both formats pass through a unified audit schema.'
      }
    ],
    resultsAndImpact: [
      'Demonstrates clear separation between automated issue detection and accountable human review.',
      'Currently in active development toward end-to-end workflow refinement.'
    ],
    githubUrl: '',
    liveUrl: ''
  },
  {
    id: 'sla-guardian',
    title: 'SLA Guardian',
    shortDescription:
      'A 5G network slicing resource allocation project evaluating reinforcement learning policies to uphold strict service-level agreements.',
    thumbnail: '/assets/images/projects/sla-guardian.svg',
    thumbnailAlt: 'SLA Guardian 5G slice resource allocation and telemetry chart preview',
    screenshots: [
      {
        src: '/assets/images/projects/sla-guardian.svg',
        caption: 'Simulated eMBB, URLLC, and mURLLC slice allocation compared against SLA thresholds.'
      }
    ],
    status: 'In Progress',
    primaryCategory: 'Machine Learning',
    categories: ['Machine Learning', 'Artificial Intelligence', 'Data Analytics'],
    technologies: ['Python', 'Reinforcement Learning', 'Simulation', 'Data Visualization'],
    featured: true,
    sortOrder: 3,
    problemStatement:
      'Static network resource scheduling cannot reliably protect strict latency and throughput guarantees simultaneously across competing 5G slice classes.',
    proposedSolution:
      'Created a Python-based 5G slicing simulation environment modeling eMBB, URLLC, and mURLLC traffic and comparing heuristic allocation policies with reinforcement learning agents.',
    keyFeatures: [
      'Simulation of heterogeneous 5G network slice traffic demands',
      'Dedicated modeling of eMBB, URLLC, and mURLLC traffic profiles',
      'Pluggable baseline resource allocation policies for fair benchmarking',
      'Reinforcement learning agent optimizing dynamic slice allocation',
      'SLA performance monitoring and telemetry visualization'
    ],
    architectureOverview: {
      summary:
        'Modular Python simulation loop paired with policy evaluators, RL training/inference loop, and SLA visualization outputs.',
      layers: [
        {
          layer: 'Traffic & Slice Simulator',
          detail: 'Models arrival rates, queue pressure, and latency thresholds across 5G slice categories.'
        },
        {
          layer: 'Allocation Policy Engine',
          detail: 'Executes static/baseline policies alongside RL-learned allocation actions.'
        },
        {
          layer: 'Telemetry & Visualization',
          detail: 'Aggregates SLA compliance metrics and renders policy comparison plots.'
        }
      ]
    },
    developmentProcess: [
      'Formulated state, action, and SLA-penalty reward representations for 5G slices.',
      'Built baseline scheduling policies to establish comparative metrics.',
      'Integrated visual telemetry to inspect SLA violations under varying traffic loads.'
    ],
    individualContribution:
      'Engineered the simulation model, RL policy integration, and SLA metric visualizations.',
    challengesAndSolutions: [
      {
        challenge: 'Balancing competing slice priorities without starving high-throughput traffic.',
        solution: 'Tuned reward penalties around per-slice SLA thresholds to evaluate trade-offs quantitatively.'
      }
    ],
    resultsAndImpact: [
      'Provides an interpretable simulation testbed for comparing RL-driven vs. static allocation strategies.'
    ],
    githubUrl: '',
    liveUrl: ''
  },
  {
    id: 'insightshub',
    title: 'InsightsHub',
    shortDescription:
      'A college feedback and analytics platform designed to capture student input securely and turn responses into structured insights.',
    thumbnail: '/assets/images/projects/insightshub.svg',
    thumbnailAlt: 'InsightsHub campus feedback and department analytics dashboard preview',
    screenshots: [
      {
        src: '/assets/images/projects/insightshub.svg',
        caption: 'Role-gated administrative feedback breakdown and submission tracker.'
      }
    ],
    status: 'In Progress',
    primaryCategory: 'Full-stack Development',
    categories: ['Full-stack Development', 'Web Development', 'Data Analytics'],
    technologies: ['React', 'Firebase', 'Firestore', 'JavaScript'],
    featured: true,
    sortOrder: 4,
    problemStatement:
      'Ad-hoc campus feedback spreadsheets make it difficult to authenticate student submissions, protect administrative views, and surface department-level trends.',
    proposedSolution:
      'Built a React and Firebase web platform featuring authenticated student feedback forms, Firestore persistence, role-based administrative views, and visual analytics.',
    keyFeatures: [
      'Student authentication powered by Firebase Auth',
      'Structured feedback submission flows across campus categories',
      'Administrative access controls for aggregated oversight',
      'Real-time Firestore storage and query pipelines',
      'Visual analytics summarizing student feedback trends'
    ],
    architectureOverview: {
      summary:
        'React SPA backed directly by Firebase Authentication and Cloud Firestore collections with role-aware views.',
      layers: [
        {
          layer: 'Client Workspace',
          detail: 'React views split cleanly between student submission portals and admin dashboards.'
        },
        {
          layer: 'Auth & Security',
          detail: 'Firebase authentication guarding submission integrity and administrative routes.'
        },
        {
          layer: 'Data & Analytics',
          detail: 'Firestore structured documents feeding category summaries and visualizations.'
        }
      ]
    },
    developmentProcess: [
      'Modeled Firestore document schemas for categorized campus feedback.',
      'Implemented authentication workflows and student/admin role separation.',
      'Built interactive visual breakdown panels for administrative review.'
    ],
    individualContribution:
      'Developed React components, Firebase authentication flows, Firestore schemas, and analytics views.',
    challengesAndSolutions: [
      {
        challenge: 'Preventing duplicate or unauthenticated submissions while keeping onboarding fast.',
        solution: 'Integrated Firebase auth identity checks paired with structured form validation.'
      }
    ],
    resultsAndImpact: [
      'Centralizes fragmented feedback collection into a single role-aware analytics interface.'
    ],
    githubUrl: '',
    liveUrl: ''
  },
  {
    id: 'ddc-inventory',
    title: 'DDC Inventory and Sales Management',
    shortDescription:
      'A multi-tenant B2B inventory and sales management platform built to coordinate branch operations, orders, deliveries, and payments.',
    thumbnail: '/assets/images/projects/ddc-inventory.svg',
    thumbnailAlt: 'DDC Inventory and Sales Management multi-tenant branch operations preview',
    screenshots: [
      {
        src: '/assets/images/projects/ddc-inventory.svg',
        caption: 'Multi-tenant distribution dashboard showing stock ledger, sales pipeline, and settlement status.'
      }
    ],
    status: 'In Progress',
    primaryCategory: 'Full-stack Development',
    categories: ['Full-stack Development', 'Web Development'],
    technologies: ['React', 'TypeScript', 'Vite', 'Firebase'],
    featured: false,
    sortOrder: 5,
    problemStatement:
      'Multi-branch distribution businesses struggle to track branch-specific stock levels, sales orders, dispatches, and payment settlements without error-prone spreadsheets.',
    proposedSolution:
      'Engineered a strongly typed multi-tenant React and TypeScript application organizing branch-isolated inventory, order pipelines, delivery workflows, and payment tracking.',
    keyFeatures: [
      'Role-based access tailored to branch operators and managers',
      'Real-time inventory management across SKU lines',
      'B2B sales and order processing workflows',
      'Delivery dispatch tracking and payment reconciliation states',
      'Multi-tenant branch isolation and operational overview'
    ],
    architectureOverview: {
      summary:
        'Vite + React + TypeScript application structured around typed domain entities for tenants, inventory, orders, and settlements.',
      layers: [
        {
          layer: 'Typed Domain Layer',
          detail: 'TypeScript interfaces governing stock mutations, role permissions, and order state transitions.'
        },
        {
          layer: 'Branch Operations UI',
          detail: 'Modular React workflows for stock intake, order creation, dispatch, and settlement.'
        },
        {
          layer: 'Backend Integration',
          detail: 'Configured persistence layer supporting multi-tenant branch scoping.'
        }
      ]
    },
    developmentProcess: [
      'Mapped end-to-end B2B distribution lifecycle from stock entry to payment reconciliation.',
      'Enforced TypeScript domain models to prevent inconsistent order/delivery states.',
      'Built branch-scoped UI views supporting role-based workflows.'
    ],
    individualContribution:
      'Implemented TypeScript frontend architecture, branch role workflows, and order/inventory interfaces.',
    challengesAndSolutions: [
      {
        challenge: 'Keeping multi-branch stock and payment state consistent across user roles.',
        solution: 'Modeled explicit order lifecycle transitions and tenant boundaries in TypeScript.'
      }
    ],
    resultsAndImpact: [
      'Streamlines branch-level visibility across inventory, order fulfillment, and payment statuses.'
    ],
    githubUrl: '',
    liveUrl: ''
  },
  {
    id: 'ai-library-agent',
    title: 'AI Library Management Agent',
    shortDescription:
      'A planned AI-assisted library companion designed to help students discover academic books, receive tailored suggestions, and track due dates.',
    thumbnail: '/assets/images/projects/ai-library-agent.svg',
    thumbnailAlt: 'AI Library Management Agent planned search and recommendation concept preview',
    screenshots: [
      {
        src: '/assets/images/projects/ai-library-agent.svg',
        caption: 'Planned concept for natural-language catalog search, recommendations, and due-date tracking.'
      }
    ],
    status: 'Planned',
    primaryCategory: 'Artificial Intelligence',
    categories: ['Artificial Intelligence', 'Web Development'],
    technologies: ['Planned Stack (TBD)'],
    featured: false,
    sortOrder: 6,
    problemStatement:
      'Conventional library portals rely on rigid exact-match search and offer minimal personalized discovery or proactive loan due-date guidance.',
    proposedSolution:
      'Scoping an AI-assisted search and recommendation agent layered atop student loan tracking and automated due-date reminders.',
    keyFeatures: [
      'Conversational and topic-based book search (Planned)',
      'Coursework-aligned academic resource recommendations (Planned)',
      'Borrowing ledger and due-date tracking reminders (Planned)',
      'Personalized reading lists tailored to student interests (Planned)'
    ],
    architectureOverview: {
      summary:
        'Architecture and implementation stack are currently in planning prior to active development.',
      layers: [
        {
          layer: 'Planned Discovery Layer',
          detail: 'Natural-language query translation mapped against catalog metadata.'
        },
        {
          layer: 'Planned Loan Tracker',
          detail: 'Student borrowing timeline with proactive due-date alerts.'
        }
      ]
    },
    developmentProcess: [
      'Drafted student user stories around discovery, recommendations, and due-date tracking.',
      'Evaluating technology stack options prior to prototyping.'
    ],
    individualContribution: 'Concept specification, user workflow design, and feature scoping.',
    challengesAndSolutions: [
      {
        challenge: 'Ensuring recommendations remain grounded in actual available catalog entries.',
        solution: 'Planning catalog-grounded retrieval before generative ranking is introduced.'
      }
    ],
    resultsAndImpact: [
      'Scoped roadmap ready for implementation; explicitly marked Planned until build begins.'
    ],
    githubUrl: '',
    liveUrl: ''
  }
];

export const TECH_CATEGORIES: TechCategory[] = [
  'Programming Languages',
  'Frontend Development',
  'Backend Development',
  'Databases',
  'AI and Machine Learning',
  'Data Analytics',
  'Developer Tools'
];

export const TECH_STACK: TechItem[] = [
  // Programming Languages
  {
    id: 'java',
    name: 'Java',
    category: 'Programming Languages',
    iconKey: 'java',
    description: 'Object-oriented programming, core computer science coursework, and problem solving.',
    projectIds: [],
    verified: true
  },
  {
    id: 'python',
    name: 'Python',
    category: 'Programming Languages',
    iconKey: 'python',
    description: 'Backend APIs, PDF/OCR processing, RL simulation, and data visualization.',
    projectIds: ['refersure', 'sla-guardian'],
    verified: true
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'Programming Languages',
    iconKey: 'javascript',
    description: 'Modern ES6+ client interactivity, state flows, and web applications.',
    projectIds: ['learnlens', 'insightshub'],
    verified: true
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'Programming Languages',
    iconKey: 'typescript',
    description: 'Strongly typed frontend architecture and multi-tenant domain modeling.',
    projectIds: ['ddc-inventory'],
    verified: true
  },
  {
    id: 'c',
    name: 'C',
    category: 'Programming Languages',
    iconKey: 'c',
    description: 'Systems fundamentals, memory concepts, and data structures implementation.',
    projectIds: [],
    verified: true
  },

  // Frontend Development
  {
    id: 'html5',
    name: 'HTML5',
    category: 'Frontend Development',
    iconKey: 'html5',
    description: 'Semantic document landmarks, accessible forms, and clean markup.',
    projectIds: ['learnlens', 'insightshub', 'ddc-inventory'],
    verified: true
  },
  {
    id: 'css3',
    name: 'CSS3',
    category: 'Frontend Development',
    iconKey: 'css3',
    description: 'Responsive Grid/Flexbox layouts, design tokens, and adaptive theming.',
    projectIds: ['learnlens', 'insightshub'],
    verified: true
  },
  {
    id: 'react',
    name: 'React',
    category: 'Frontend Development',
    iconKey: 'react',
    description: 'Component-driven user interfaces across accessibility, healthcare, analytics, and B2B apps.',
    projectIds: ['learnlens', 'refersure', 'insightshub', 'ddc-inventory'],
    verified: true
  },
  {
    id: 'responsive-design',
    name: 'Responsive Web Design',
    category: 'Frontend Development',
    iconKey: 'responsive',
    description: 'Mobile-first layouts engineered cleanly across phones, tablets, and desktops.',
    projectIds: ['learnlens', 'insightshub', 'ddc-inventory'],
    verified: true
  },
  {
    id: 'vite',
    name: 'Vite',
    category: 'Frontend Development',
    iconKey: 'vite',
    description: 'Fast frontend tooling and modular production bundling.',
    projectIds: ['ddc-inventory'],
    verified: true
  },

  // Backend Development
  {
    id: 'fastapi',
    name: 'FastAPI',
    category: 'Backend Development',
    iconKey: 'fastapi',
    description: 'High-clarity Python REST endpoints for referral ingestion and audit services.',
    projectIds: ['refersure'],
    verified: true
  },
  {
    id: 'rest-apis',
    name: 'REST API Fundamentals',
    category: 'Backend Development',
    iconKey: 'api',
    description: 'Resource design, JSON contracts, validation, and frontend-backend integration.',
    projectIds: ['refersure', 'insightshub'],
    verified: true
  },
  {
    id: 'firebase-services',
    name: 'Firebase Auth & Services',
    category: 'Backend Development',
    iconKey: 'firebase',
    description: 'Authentication, role access, and cloud-hosted application integration.',
    projectIds: ['learnlens', 'refersure', 'insightshub', 'ddc-inventory'],
    verified: true
  },

  // Databases
  {
    id: 'sql',
    name: 'SQL',
    category: 'Databases',
    iconKey: 'sql',
    description: 'Relational data modeling, structured queries, and normalization.',
    projectIds: [],
    verified: true
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    category: 'Databases',
    iconKey: 'mongodb',
    description: 'Document-oriented collections and flexible schema modeling.',
    projectIds: [],
    verified: true
  },
  {
    id: 'firestore',
    name: 'Firebase Firestore',
    category: 'Databases',
    iconKey: 'firestore',
    description: 'Real-time NoSQL synchronization and collection security structuring.',
    projectIds: ['learnlens', 'insightshub', 'ddc-inventory'],
    verified: true
  },

  // AI and Machine Learning
  {
    id: 'ml-fundamentals',
    name: 'Machine Learning Fundamentals',
    category: 'AI and Machine Learning',
    iconKey: 'ml',
    description: 'Supervised modeling concepts, evaluation workflows, and reinforcement learning exploration.',
    projectIds: ['sla-guardian'],
    verified: true
  },
  {
    id: 'generative-ai',
    name: 'Generative AI',
    category: 'AI and Machine Learning',
    iconKey: 'genai',
    description: 'AI-assisted summarization, interactive quiz generation, and workflow assistance.',
    projectIds: ['learnlens', 'ai-library-agent'],
    verified: true
  },
  {
    id: 'rl-simulation',
    name: 'Reinforcement Learning & Simulation',
    category: 'AI and Machine Learning',
    iconKey: 'rl',
    description: 'Policy evaluation in 5G network slicing environments against SLA targets.',
    projectIds: ['sla-guardian'],
    verified: true
  },
  {
    id: 'doc-ocr',
    name: 'PyMuPDF & OCR Pipelines',
    category: 'AI and Machine Learning',
    iconKey: 'ocr',
    description: 'Extracting structured clinical context from native and scanned PDF documents.',
    projectIds: ['refersure'],
    verified: true
  },
  {
    id: 'pytorch',
    name: 'PyTorch',
    category: 'AI and Machine Learning',
    iconKey: 'ml',
    description: 'Deep learning framework (enable verified: true once proficiency is confirmed).',
    projectIds: [],
    verified: false
  },

  // Data Analytics
  {
    id: 'power-bi',
    name: 'Power BI',
    category: 'Data Analytics',
    iconKey: 'powerbi',
    description: 'Interactive business reporting dashboards and KPI visualization.',
    projectIds: [],
    verified: true
  },
  {
    id: 'tableau',
    name: 'Tableau',
    category: 'Data Analytics',
    iconKey: 'tableau',
    description: 'Exploratory visual analytics and comparative multi-dimensional charts.',
    projectIds: [],
    verified: true
  },
  {
    id: 'python-viz',
    name: 'Python Data Visualization',
    category: 'Data Analytics',
    iconKey: 'chart',
    description: 'Plotting SLA compliance, policy telemetry, and analytical trends.',
    projectIds: ['sla-guardian', 'insightshub'],
    verified: true
  },

  // Developer Tools
  {
    id: 'oracle-cloud',
    name: 'Oracle Cloud',
    category: 'Developer Tools',
    iconKey: 'cloud',
    description: 'Cloud infrastructure foundations and certified OCI concepts.',
    projectIds: [],
    verified: true
  },
  {
    id: 'git',
    name: 'Git',
    category: 'Developer Tools',
    iconKey: 'git',
    description: 'Branch-based version control, clean commit histories, and collaboration.',
    projectIds: ['learnlens', 'refersure', 'sla-guardian', 'insightshub', 'ddc-inventory'],
    verified: true
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'Developer Tools',
    iconKey: 'github',
    description: 'Repository hosting, pull requests, and issue/project organization.',
    projectIds: ['learnlens', 'refersure', 'sla-guardian', 'insightshub', 'ddc-inventory'],
    verified: true
  },
  {
    id: 'vscode',
    name: 'VS Code',
    category: 'Developer Tools',
    iconKey: 'terminal',
    description: 'Primary code editor, debugging workflows, and integrated terminals.',
    projectIds: ['learnlens', 'refersure', 'sla-guardian', 'insightshub', 'ddc-inventory'],
    verified: true
  },
  {
    id: 'cursor',
    name: 'Cursor',
    category: 'Developer Tools',
    iconKey: 'sparkles',
    description: 'AI-assisted IDE workflow for rapid prototyping and code exploration.',
    projectIds: ['learnlens', 'ddc-inventory'],
    verified: true
  }
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'gcem-hacks-4',
    eventName: 'GCEM Hacks 4.0',
    position: '1st Place',
    date: 'Verify date in portfolioData.ts',
    institution: 'Gopalan College of Engineering and Management',
    projectName: 'Personalized AI Learning Assistant',
    description:
      'Won 1st Place in a 24-hour national-level hackathon by building a personalized AI learning assistant centered on accessibility and learning support.',
    contribution: 'End-to-end solution design, accessibility focus, and 24-hour hackathon execution.',
    focusArea: 'Accessibility & Learning Support',
    supportingImage: '/assets/images/projects/learnlens.svg',
    credentialUrl: ''
  },
  {
    id: 'aws-student-builder',
    eventName: 'AWS Student Builder Group Hackathon',
    position: '2nd Place',
    date: 'Verify date in portfolioData.ts',
    institution: 'Presidency University, Bengaluru',
    projectId: 'learnlens',
    projectName: 'LearnLens',
    description:
      'Secured 2nd Place for LearnLens, an accessibility-focused AI learning platform supporting dyslexia-friendly reading and ADHD-focused study modes.',
    contribution: 'Technical specifications, system architecture, and pitch deck.',
    focusArea: 'Accessible AI Learning Architecture',
    supportingImage: '/assets/images/projects/learnlens.svg',
    credentialUrl: 'https://aws-lemon-pi.vercel.app/'
  }
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'oracle-cloud',
    name: 'Oracle Cloud Certification',
    issuer: 'Oracle',
    date: 'Completion date pending verification',
    credentialUrl: '',
    certificateImage: '',
    notes: 'Add verified date, credential URL, or certificate image in src/data/portfolioData.ts.'
  },
  {
    id: 'oracle-ai-foundations',
    name: 'Oracle AI Foundations Associate',
    issuer: 'Oracle',
    date: 'Completion date pending verification',
    credentialUrl: '',
    certificateImage: '',
    notes: 'Add verified date, credential URL, or certificate image in src/data/portfolioData.ts.'
  },
  {
    id: 'dsa-c',
    name: 'Data Structures Using C',
    issuer: 'Issuing organization pending verification',
    date: 'Completion date pending verification',
    credentialUrl: '',
    certificateImage: '',
    notes: 'Verify issuing organization and completion date in src/data/portfolioData.ts.'
  },
  {
    id: 'kaggle-ai',
    name: 'Kaggle AI Course',
    issuer: 'Kaggle',
    date: 'Completion date pending verification',
    credentialUrl: '',
    certificateImage: '',
    notes: 'Add verified completion date or Kaggle badge URL in src/data/portfolioData.ts.'
  }
];

export const JOURNEY_TIMELINE: EducationTimelineMilestone[] = [
  {
    id: 'cse-degree',
    period: 'Ongoing',
    title: 'B.E. in Computer Science Engineering',
    subtitle: 'East Point College of Engineering and Technology · 9.0 / 10 CGPA (Verify)',
    description:
      'Building strong foundations in algorithms, data structures using C, Java/Python, databases, and software system design.'
  },
  {
    id: 'hackathon-wins',
    period: 'Hackathons',
    title: 'National & Campus Podium Finishes',
    subtitle: 'GCEM Hacks 4.0 (1st Place) & AWS Student Builder Group (2nd Place)',
    description:
      'Delivered accessible AI learning software under tight hackathon constraints—shipping LearnLens live to Vercel.'
  },
  {
    id: 'fullstack-ai-builds',
    period: 'Engineering Builds',
    title: 'Full-Stack, Healthcare AI & 5G Simulation',
    subtitle: 'ReferSure · SLA Guardian · InsightsHub · DDC Inventory',
    description:
      'Expanded from hackathon prototypes into FastAPI/OCR pipelines, multi-tenant TypeScript B2B apps, Firestore analytics, and RL simulations.'
  },
  {
    id: 'cloud-ai-certs',
    period: 'Credentials',
    title: 'Cloud & AI Foundations',
    subtitle: 'Oracle Cloud · Oracle AI Foundations · Kaggle AI · DSA in C',
    description:
      'Complemented hands-on projects with structured credentials across cloud infrastructure and AI fundamentals.'
  }
];

export const VERIFIED_TECH_LIST = TECH_STACK.filter((t) => t.verified !== false);
