import type {
  StatMetric,
  ExperienceItem,
  SkillCategory,
  ServiceItem,
  EngineeringHighlight,
  CertificateItem,
  FocusItem,
} from '../types';

export const STATS_DATA: StatMetric[] = [
  {
    label: 'Years Experience',
    value: 2,
    suffix: '+',
    description: 'Specializing in Web & Mobile Solutions',
  },
  {
    label: 'Production Applications',
    value: 5,
    suffix: '+',
    description: 'Deploys across Web, iOS, Android & Huawei',
  },
  {
    label: 'Code Efficiency & Speed',
    value: 40,
    suffix: '%',
    description: 'Average rendering performance boost',
  },
  {
    label: 'Tech Stack Mastery',
    value: 15,
    suffix: '+',
    description: 'Modern frameworks, libraries & tools',
  },
];

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    id: 'mindgraph-ft',
    role: 'Frontend Developer',
    company: 'MINDGRAPH TECHNOLOGIES',
    location: 'Coimbatore, India',
    period: '05/2024 – Present',
    isCurrent: true,
    type: 'Full-time',
    description:
      'Engineering high-impact enterprise frontend interfaces, mobile applications, and AI integrations. Spearheading React Native and Next.js feature deployments while maintaining production stability in fast-paced Agile sprint environments.',
    achievements: [
      'Architected cross-platform React Native features deployed across Android, iOS, and Huawei AppGallery environments.',
      'Developed real-time GenAI Chatbot interfaces featuring interactive data visualizations and streaming AI API integrations.',
      'Engineered digital signature workflow modules with custom interactive PDF coordinate selection and automated document generation.',
      'Optimized React application state management and asynchronous data orchestration utilizing Redux-Saga pipelines.',
      'Collaborated with cross-functional product, QA, and backend engineering teams to troubleshoot production issues and accelerate feature rollout.',
    ],
    techStack: [
      'React.js',
      'React Native',
      'Next.js',
      'TypeScript',
      'Redux-Saga',
      'Node.js',
      'REST APIs',
      'Tailwind CSS',
    ],
  },
  {
    id: 'mindgraph-intern',
    role: 'Frontend Developer Intern',
    company: 'MINDGRAPH TECHNOLOGIES',
    location: 'Coimbatore, India',
    period: '09/2023 – 04/2024',
    type: 'Internship',
    description:
      'Contributed to core product developments, document processing modules, and interactive analytics dashboards.',
    achievements: [
      'Built interactive document parsing modules supporting automated PDF/Excel file processing for AI-assisted QA workflows.',
      'Designed reusable component libraries for Customer360 analytics dashboards using Recharts and modular UI architecture.',
      'Refactored profile creation and onboarding editing flows to elevate mobile UI/UX usability scores.',
      'Integrated RESTful APIs with strict error handling and offline state resilience.',
    ],
    techStack: [
      'React.js',
      'JavaScript',
      'Redux',
      'Recharts',
      'Tailwind CSS',
      'REST APIs',
      'Git',
    ],
  },
  {
    id: 'xyloinc-intern',
    role: 'Frontend Developer Intern',
    company: 'XYLOINC TECHNOLOGIES',
    location: 'Coimbatore, India',
    period: '05/2023 – 08/2023',
    type: 'Internship',
    description:
      'Assisted in building responsive web components and optimizing frontend performance standards.',
    achievements: [
      'Developed responsive, accessibly styled web UI components following modern Figma design specs.',
      'Participated in daily Agile standups, code reviews, and cross-browser troubleshooting.',
      'Implemented frontend performance optimizations reducing initial render times.',
    ],
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Bootstrap', 'Git'],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Frontend Architecture',
    iconName: 'Layout',
    skills: [
      { name: 'React.js', level: 95, popular: true },
      { name: 'Next.js', level: 90, popular: true },
      { name: 'React Native', level: 92, popular: true },
      { name: 'TypeScript', level: 88, popular: true },
      { name: 'JavaScript (ES6+)', level: 95 },
      { name: 'Redux & Redux-Saga', level: 85 },
      { name: 'Tailwind CSS', level: 95, popular: true },
    ],
  },
  {
    title: 'Backend & Systems',
    iconName: 'Server',
    skills: [
      { name: 'Node.js', level: 85, popular: true },
      { name: 'Express.js', level: 88, popular: true },
      { name: 'RESTful API Design', level: 90 },
      { name: 'Asynchronous Workflows', level: 85 },
    ],
  },
  {
    title: 'Database Systems',
    iconName: 'Database',
    skills: [
      { name: 'MySQL', level: 82 },
      { name: 'PostgreSQL', level: 80, popular: true },
      { name: 'MongoDB', level: 85, popular: true },
    ],
  },
  {
    title: 'Cloud & DevOps',
    iconName: 'Cloud',
    skills: [
      { name: 'Microsoft Azure (AZ-900 Certified)', level: 78, popular: true },
      { name: 'Google Cloud Platform (GCP)', level: 72 },
      { name: 'Docker', level: 75, popular: true },
      { name: 'Nginx', level: 70 },
    ],
  },
  {
    title: 'Developer Tools',
    iconName: 'Wrench',
    skills: [
      { name: 'Git & GitHub', level: 92 },
      { name: 'VS Code', level: 95 },
      { name: 'Postman API Suite', level: 90 },
    ],
  },
];

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'web-dev',
    title: 'Web Application Development',
    description:
      'Designing and developing modern, lightning-fast Single Page & Server-Rendered web applications with Next.js, React, and TypeScript.',
    icon: 'Globe',
    deliverables: [
      'Single Page Applications (SPAs)',
      'Server-Side Rendering (SSR) & SSG',
      'Responsive Mobile-First Interfaces',
      'SEO & Core Web Vitals Optimization',
    ],
    gradient: 'from-indigo-500/20 via-purple-500/20 to-cyan-500/20',
  },
  {
    id: 'mobile-dev',
    title: 'React Native Mobile Apps',
    description:
      'Building native-feeling iOS, Android, and multi-store mobile applications from a unified TypeScript codebase.',
    icon: 'Smartphone',
    deliverables: [
      'Cross-platform iOS & Android Apps',
      'Huawei AppGallery Compatibility',
      'Offline-first State Management',
      'Smooth Touch & Gesture Micro-interactions',
    ],
    gradient: 'from-purple-500/20 via-pink-500/20 to-indigo-500/20',
  },
  {
    id: 'frontend-eng',
    title: 'Frontend Engineering & Architecture',
    description:
      'Structuring clean, scalable component design systems, state stores, and micro-frontend architectures built for enterprise longevity.',
    icon: 'Cpu',
    deliverables: [
      'Reusable Component Libraries',
      'Redux-Saga & Async Flow Controls',
      'Design Token Integration',
      'Strict TypeScript Architecture',
    ],
    gradient: 'from-cyan-500/20 via-indigo-500/20 to-purple-500/20',
  },
  {
    id: 'backend-dev',
    title: 'Backend & REST API Integration',
    description:
      'Building secure, RESTful microservices with Node.js and Express, integrated with MongoDB, MySQL, and PostgreSQL backends.',
    icon: 'Server',
    deliverables: [
      'RESTful API Microservices',
      'JWT Authentication & Security',
      'Database Schema Architecture',
      'Third-party Webhook Integrations',
    ],
    gradient: 'from-indigo-500/20 via-cyan-500/20 to-blue-500/20',
  },
  {
    id: 'perf-opt',
    title: 'Performance & Bundle Engineering',
    description:
      'Profiling production web and mobile apps to eliminate render lag, reduce JS bundle sizes, and optimize memory footprints.',
    icon: 'Zap',
    deliverables: [
      'Code Splitting & Lazy Loading',
      'Memory Leak & Render Profiling',
      'Image & Asset Compression',
      'Lighthouse 95+ Metric Audits',
    ],
    gradient: 'from-emerald-500/20 via-cyan-500/20 to-indigo-500/20',
  },
  {
    id: 'app-mod',
    title: 'Application Modernization',
    description:
      'Refactoring legacy codebases into modern React 19/Next.js architectures with clean TypeScript patterns.',
    icon: 'RefreshCw',
    deliverables: [
      'Legacy Refactoring & Migration',
      'Type Safety Overhaul',
      'UI/UX Design Elevation',
      'Automated Test Integration',
    ],
    gradient: 'from-purple-500/20 via-indigo-500/20 to-cyan-500/20',
  },
];

export const HIGHLIGHTS_DATA: EngineeringHighlight[] = [
  {
    id: 'cross-platform-engine',
    title: 'Cross-Platform Mobile Job Architecture',
    category: 'Mobile Engineering',
    description:
      'Designed and deployed an enterprise multi-platform mobile application supporting Android, iOS, and Huawei hardware ecosystems using unified React Native code.',
    keyOutcomes: [
      'Unified 90%+ codebase across three app store ecosystems',
      'Integrated Redux-Saga for robust background sync and API caching',
      'Refactored profile creation flow to cut drop-off rate by 35%',
    ],
    tech: ['React Native', 'Redux-Saga', 'TypeScript', 'REST APIs', 'Android', 'iOS'],
    metrics: '3 Stores Deployed',
    icon: 'Smartphone',
  },
  {
    id: 'genai-interface',
    title: 'Real-Time GenAI Chatbot & Data Viz Engine',
    category: 'AI & Data Engineering',
    description:
      'Built responsive web interfaces for interactive conversational AI models with streaming responses and real-time chart renderings.',
    keyOutcomes: [
      'Built live dynamic data visualization engine consuming bot payloads',
      'Engineered smooth document comparison UI supporting concurrent file analysis',
      'Optimized DOM re-rendering during high-frequency stream inputs',
    ],
    tech: ['React.js', 'Next.js', 'Recharts', 'REST APIs', 'Tailwind CSS'],
    metrics: 'Real-time Streaming UI',
    icon: 'Bot',
  },
  {
    id: 'digital-signature-suite',
    title: 'Interactive PDF Coordinate & Digital Signature Workflow',
    category: 'Enterprise Solutions',
    description:
      'Developed a web-based digital agreement signing module with precision coordinate pinpointing for automated signature placement.',
    keyOutcomes: [
      'Created precise canvas-based PDF position tracking UI',
      'Automated document compilation and email notification triggers',
      'Reduced manual agreement signing lifecycle from days to minutes',
    ],
    tech: ['React.js', 'TypeScript', 'Node.js', 'Express', 'PDF Canvas'],
    metrics: '100% Automated Workflow',
    icon: 'FileCheck',
  },
  {
    id: 'customer360-dashboard',
    title: 'Customer360 High-Volume Data Analytics Panel',
    category: 'Frontend & Analytics',
    description:
      'Engineered interactive analytics dashboards rendering massive data payloads into smooth, actionable chart modules.',
    keyOutcomes: [
      'Implemented virtualized lists and data chunking for heavy datasets',
      'Created modular widget architecture allowing flexible dashboard layouts',
      'Enhanced UI load times by 40% with memoization strategies',
    ],
    tech: ['React.js', 'Recharts', 'Redux', 'Tailwind CSS', 'REST APIs'],
    metrics: '40% Render Boost',
    icon: 'BarChart3',
  },
];

export const CERTIFICATES_DATA: CertificateItem[] = [
  {
    id: 'az-900',
    title: 'Microsoft Certified: Azure Fundamentals (AZ-900)',
    issuer: 'Microsoft',
    credentialId: 'AZ-900 Verified',
    badgeBg: 'from-blue-600/30 to-cyan-500/30',
    skillsCovered: [
      'Cloud Architecture',
      'Azure Core Services',
      'Cloud Security & Compliance',
      'Governance & Pricing Models',
    ],
  },
  {
    id: 'java-nptel',
    title: 'Programming in Java — National Certification',
    issuer: 'NPTEL (IIT)',
    credentialId: 'NPTEL Certified',
    badgeBg: 'from-amber-600/30 to-orange-500/30',
    skillsCovered: [
      'Object-Oriented Programming (OOP)',
      'Multithreading & Concurrency',
      'Data Structures & Memory Management',
      'Java Enterprise Principles',
    ],
  },
  {
    id: 'python-nptel',
    title: 'The Joy of Computing Using Python',
    issuer: 'NPTEL (IIT)',
    credentialId: 'NPTEL Certified',
    badgeBg: 'from-emerald-600/30 to-teal-500/30',
    skillsCovered: [
      'Algorithmic Thinking',
      'Data Analysis & Visualization',
      'Scripting & Automation',
      'Problem-Solving Frameworks',
    ],
  },
];

export const FOCUS_DATA: FocusItem[] = [
  {
    id: 'scalable-backend',
    title: 'Scalable Microservice & Backend Architecture',
    description:
      'Deepening expertise in event-driven Node.js backend services, caching layers with Redis, and database query optimization for high throughput.',
    status: 'In Progress',
    icon: 'Server',
    tags: ['Node.js', 'PostgreSQL', 'System Architecture', 'Redis'],
  },
  {
    id: 'ai-workflows',
    title: 'AI-Powered Applications & LLM Workflows',
    description:
      'Integrating large language models, retrieval-augmented generation (RAG), and vector stores into responsive frontend interfaces.',
    status: 'In Progress',
    icon: 'Sparkles',
    tags: ['GenAI', 'LangChain', 'Next.js', 'Vector DBs'],
  },
  {
    id: 'cloud-devops',
    title: 'Cloud Native Infra & DevOps Engineering',
    description:
      'Expanding Azure and GCP knowledge alongside Docker containerization, CI/CD pipeline automation, and Kubernetes orchestrations.',
    status: 'Mastering',
    icon: 'Cloud',
    tags: ['Azure', 'GCP', 'Docker', 'CI/CD Pipelines'],
  },
  {
    id: 'performance-eng',
    title: 'Web Vitals & Performance Engineering',
    description:
      'Pioneering zero-CLS, sub-100ms LCP rendering optimizations, micro-animations, and GPU-accelerated canvas visuals.',
    status: 'Exploring',
    icon: 'Zap',
    tags: ['Web Vitals', 'Framer Motion', 'Canvas', 'Assembly/Wasm'],
  },
];
