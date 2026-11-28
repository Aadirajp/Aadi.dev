/**
 * Aditya Patil — Obsidian Vault Portfolio Real Data
 * All verified profile data, competitive programming metrics, hackathons, and projects.
 * Strict Exclusions applied: No aadi.dev in projects, No placeholder text.
 */

export const PROFILE = {
  name: 'Aditya Rajesh Patil',
  role: 'First-Year CSE (AIML) Undergrad & Hackathon Builder',
  status: 'STATUS: ACTIVE // PUNE, IN',
  agentId: 'AP-2026 // CLASSIFIED',
  location: 'Pune, Maharashtra, India',
  institution: 'Newton School of Technology, Ajeenkya DY Patil University (ADYPU)',
  degree: 'B.Tech in Computer Science & Engineering (AIML)',
  batch: '2026 – Present',
  bio: 'First-year B.Tech Computer Science & Engineering (AIML) student at Newton School of Technology, ADYPU, with a deep interest in competitive programming and building practical software. From researching quantitative alpha signals on WorldQuant BRAIN to co-founding AI prototypes for Smart India Hackathon, I focus on turning algorithmic thinking into clean, functional software.',
  portraitUrl: '/aditya-portrait.jpg',
  email: 'adityarajeshpatil08@gmail.com',
  github: 'https://github.com/Aadirajp',
  linkedin: 'https://www.linkedin.com/in/aditya-patil-6306a5417/',
  codeforces: 'https://codeforces.com/profile/Aditya_patil08',
  codeforcesHandle: 'Aditya_patil08',
};

export const PROJECTS = [
  {
    id: 'FILE_01',
    code: 'BRAIN',
    title: 'BRAIN — Obsidian LLM Playground',
    role: 'Creator & Developer',
    category: 'AI / LLM Engineering',
    stack: ['React 18', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Groq API'],
    description: 'Client-side LLM playground built with a Pure Obsidian Noir UI and direct Groq API integration featuring real-time LPU telemetry metrics, collapsible reasoning-model thought traces, and a Zero-Shot, One-Shot, and Few-Shot prompt analyzer.',
    highlights: [
      'Pure client-side zero-backend architecture streaming responses at ultra-low latency directly from Groq LPUs.',
      'Dynamic heuristic analyzer classifying user prompts into Zero-Shot, One-Shot, or Few-Shot prompting paradigms.',
      'Deep thought-trace collapsible drawer for reasoning models (DeepSeek-R1, GPT-OSS).',
      'Context token meter and sliding window conversation payload management.',
    ],
    liveUrl: 'https://brainxsnai.vercel.app',
    repoUrl: 'https://github.com/Aadirajp/BRAIN',
    featured: true,
  },
  {
    id: 'FILE_02',
    code: 'PACKWISE_AI',
    title: 'PACKWISE AI — Smart Packaging Engine',
    role: 'Co-Founder (Smart India Hackathon 2026 — SIH26236)',
    category: 'AI & Sustainable Packaging',
    stack: ['Python', 'HTML', 'CSS', 'AI/ML Recommendation Engine'],
    description: 'AI-driven food-preservation packaging material recommendation system built for Smart India Hackathon 2026 problem statement SIH26236 (Ministry of Food Processing Industries) to optimize shelf life and sustainable material selection.',
    highlights: [
      'Tackled Ministry of Food Processing Industries (MoFPI) challenge for shelf-life extension of perishable goods.',
      'Evaluates moisture vapor transmission rate (MVTR), oxygen transmission (OTR), and biodegradability factors.',
      'Multi-variable recommendation algorithm matching packaging polymers to produce perishability profiles.',
    ],
    liveUrl: 'https://packwise-mofpi.vercel.app',
    repoUrl: 'https://github.com/Aadirajp/packwise',
    featured: true,
  },
  {
    id: 'FILE_03',
    code: 'SURAAG_AI',
    title: 'SURAAG AI — Forensic Intelligence Graph',
    role: 'Co-Founder (Team Syndicate IX — SIH 2026 & Vanguards Hackathon)',
    category: 'Forensic Intelligence & Knowledge Graphs',
    stack: ['Python', 'Web Frontend', 'Graph & AI Analysis'],
    description: 'AI-assisted forensic investigation and criminal network analysis prototype developed with Team Syndicate IX to surface hidden entity relationships and streamline case intelligence workflows.',
    highlights: [
      'Knowledge graph visualization correlating call records, geographic pings, and suspect relational matrices.',
      'Automated evidence timeline reconstruction designed for law enforcement analysts.',
      'Selected for competition in Vanguards Hackathon and Smart India Hackathon 2026 circuits.',
    ],
    liveUrl: 'https://suraag-ai.vercel.app',
    repoUrl: 'https://github.com/Aadirajp/Suraag-AI',
    featured: true,
  },
  {
    id: 'FILE_04',
    code: 'MINI_GOOGLE',
    title: 'Mini-Google — PageRank Search Engine',
    role: 'Creator & Developer',
    category: 'Algorithms & Information Retrieval',
    stack: ['Python', 'HTML', 'CSS', 'PageRank Algorithm'],
    description: 'Custom search engine implementation utilizing the PageRank algorithm to score link authority and rank query results based on structural link graph convergence.',
    highlights: [
      'Implementation of Google\'s original PageRank power-iteration algorithm over a directed web graph.',
      'Inverted index text parser indexing document terms with frequency-inverse document frequency weighting.',
      'Interactive query interface displaying authority rank and convergence iterations.',
    ],
    liveUrl: 'https://mini-googleone.vercel.app',
    repoUrl: 'https://github.com/Aadirajp/Mini-google',
    featured: false,
  },
  {
    id: 'FILE_05',
    code: 'CLUB_AUREX',
    title: 'Club AUREX — Modern Fitness Web Platform',
    role: 'Frontend Developer',
    category: 'Frontend Engineering',
    stack: ['HTML', 'CSS', 'JavaScript'],
    description: 'Responsive web platform designed for a modern fitness club featuring membership tiers, training programs, and a sleek dark-mode interface.',
    highlights: [
      'Tailored dark-aesthetic UI engineered with high-contrast typography and fluid breakpoint scaling.',
      'Interactive membership tier selector and workout regimen showcase.',
      'Performance-optimized client bundle loading instantaneously across mobile devices.',
    ],
    liveUrl: 'https://club-aurex.vercel.app',
    repoUrl: 'https://github.com/Aadirajp/aurexfitnessXnirmaan3.0',
    featured: false,
  },
  {
    id: 'FILE_06',
    code: 'NST_EVENTS',
    title: 'NST Events Portal — Campus Events Hub',
    role: 'Frontend Contributor (NST-SDC)',
    category: 'Campus Web Applications',
    stack: ['React', 'Tailwind CSS', 'UI Engineering'],
    description: 'Student-facing campus events web portal (events.nstsdc.org), focused on clean layout architecture, calendar views, and frontend visual polish.',
    highlights: [
      'Official campus event aggregation platform built under the NST Software Development Club.',
      'Designed responsive timeline view and event registration interactive modules.',
      'Standardized reusable Tailwind components for rapid feature additions across student teams.',
    ],
    liveUrl: null,
    repoUrl: 'https://github.com/Aadirajp/nst--events',
    featured: false,
  },
];

export const MILESTONES = [
  {
    id: 'badge-wq',
    badge: 'WorldQuant Alpha Researcher',
    badgeShort: 'WQ Alpha Researcher',
    org: 'WorldQuant BRAIN',
    role: 'Research Consultant',
    status: 'ACTIVE',
    date: '2026 – Present',
    description: 'Researching, designing, and testing quantitative alpha signals in FASTEXPR for US Equities across the TOP3000 universe via the WorldQuant Consultant Accelerator Program.',
    skills: ['FASTEXPR', 'Quantitative Finance', 'Market Microstructure', 'Signal Simulation'],
  },
  {
    id: 'badge-icpc',
    badge: 'ICPC 2026 Preliminaries',
    badgeShort: 'ICPC Competitor',
    org: 'International Collegiate Programming Contest',
    role: 'Competitor',
    status: 'COMPLETED',
    date: '2026',
    description: 'Competed in the International Collegiate Programming Contest preliminaries as a first-year undergraduate, solving algorithmic and data-structure problems under strict contest constraints.',
    skills: ['C++', 'Competitive Programming', 'Graph Theory', 'Dynamic Programming'],
  },
  {
    id: 'badge-sih',
    badge: 'SIH 2026 Co-Founder',
    badgeShort: 'SIH Co-Founder',
    org: 'Smart India Hackathon',
    role: 'Co-Founder (Packwise AI & Syndicate IX)',
    status: 'VERIFIED',
    date: '2026',
    description: 'Co-founded Packwise AI for MoFPI problem statement SIH26236 and Suraag AI with Team Syndicate IX for forensic criminal network intelligence.',
    skills: ['AI/ML Architecture', 'Full-Stack Rapid Prototyping', 'Team Leadership'],
  },
  {
    id: 'badge-cf',
    badge: 'Codeforces Competitor',
    badgeShort: 'Codeforces (Aditya_patil08)',
    org: 'Codeforces',
    role: 'Active Contestant',
    status: 'RANKED',
    date: 'Ongoing',
    description: 'Regular participant in Div. 2 / Div. 3 contests, strengthening algorithmic problem-solving speed, edge-case analysis, and complexity bounds.',
    skills: ['Number Theory', 'Combinatorics', 'Greedy Algorithms', 'Trees & Graphs'],
  },
];

export const COMMUNITIES = [
  {
    name: 'Algonauts (NST-CP)',
    role: 'Member',
    focus: 'Competitive Programming & Data Structures',
    description: 'Active member of Newton School of Technology\'s competitive programming club, practicing algorithms in C++ and Python on Codeforces (Aditya_patil08).',
  },
  {
    name: 'NST-SDC (Software Development Club)',
    role: 'Frontend Contributor',
    focus: 'Campus Production Software & Open Source',
    description: 'Contributing to campus software development initiatives, tooling, and student web tools including the NST Events platform.',
  },
  {
    name: 'Quant Community NST-ADYPU',
    role: 'Member',
    focus: 'Algorithmic Trading & Mathematical Finance',
    description: 'Exploring quantitative finance modeling, backtesting methodologies, and algorithmic market strategies alongside fellow student researchers.',
  },
];

export const SKILLS_MATRIX = [
  {
    category: 'Languages',
    code: 'LANG',
    skills: [
      { name: 'Python', level: 'Advanced', highlight: 'AI/ML & Algorithmic Scripting' },
      { name: 'C++', level: 'Proficient', highlight: 'Competitive Programming & DSA' },
      { name: 'HTML5', level: 'Advanced', highlight: 'Semantic Layout & Accessibility' },
      { name: 'CSS3', level: 'Advanced', highlight: 'Modern Flexbox, Grid, Animations' },
    ],
  },
  {
    category: 'Frontend & Motion',
    code: 'UI_ENGINEERING',
    skills: [
      { name: 'React 18', level: 'Advanced', highlight: 'Component Architecture & State' },
      { name: 'Vite', level: 'Advanced', highlight: 'Modern ESM Build Tooling' },
      { name: 'Tailwind CSS', level: 'Advanced', highlight: 'Design Systems & Obsidian Noir' },
      { name: 'Framer Motion', level: 'Proficient', highlight: 'GPU-Accelerated Spring Motion' },
    ],
  },
  {
    category: 'Tools & Platforms',
    code: 'INFRA',
    skills: [
      { name: 'Git & GitHub', level: 'Advanced', highlight: 'Version Control & Workflows' },
      { name: 'Vercel', level: 'Advanced', highlight: 'Production Deployment & CI/CD' },
      { name: 'Groq API', level: 'Proficient', highlight: 'LPU Inference & Streaming' },
      { name: 'WorldQuant BRAIN', level: 'Proficient', highlight: 'FASTEXPR & Alpha Research' },
      { name: 'n8n', level: 'Intermediate', highlight: 'Workflow Automation' },
    ],
  },
  {
    category: 'Core Disciplines',
    code: 'DISCIPLINES',
    skills: [
      { name: 'Competitive Programming', level: 'Active', highlight: 'ICPC, Codeforces rounds' },
      { name: 'Data Structures & Algorithms', level: 'Strong', highlight: 'Trees, Graphs, DP, Math' },
      { name: 'AI/ML Applications', level: 'Building', highlight: 'Heuristics, Recommendation' },
      { name: 'Software Development', level: 'Practitioner', highlight: 'Clean, Functional Software' },
    ],
  },
];

export const EDUCATION = [
  {
    period: '2026 – Present',
    degree: 'B.Tech in Computer Science & Engineering (AIML)',
    institution: 'Newton School of Technology, Ajeenkya DY Patil University (ADYPU)',
    location: 'Pune, Maharashtra',
    details: 'Focusing on artificial intelligence, algorithmic problem solving, machine learning applications, and competitive programming.',
    current: true,
  },
  {
    period: '2024 – 2026',
    degree: 'Higher Secondary Certificate (HSC) — Class 12th',
    institution: 'Royal Junior College',
    location: 'Maharashtra',
    details: 'Science stream with focus on Mathematics, Physics, and Chemistry.',
    current: false,
  },
  {
    period: 'Completed 2024',
    degree: 'Secondary School Certificate (SSC) — Class 10th',
    institution: 'Holy Angels School',
    location: 'Maharashtra',
    details: 'Strong foundation in Science and Mathematics.',
    current: false,
  },
];
