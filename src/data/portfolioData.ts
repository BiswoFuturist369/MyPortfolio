export type ProjectCategory = 'Live Sites' | 'Systems & AI' | 'Quantum & Web3';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  tagline: string;
  category: ProjectCategory;
  year: string;
  status: string;
  accent: string;
  accentSecondary: string;
  cardBg: string;
  cardText: string;
  badgeText: string;
  url?: string;
  githubUrl?: string;
  stack: string[];
  summary: string;
  highlights: string[];
  metrics: { label: string; value: string }[];
  visualType: 'urbrand' | 'brandgrow' | 'unihack' | 'outerspace' | 'upasthithai' | 'quantum' | 'whatsapp' | 'voting';
}

export const PROFILE = {
  name: 'Bisworanjan Nayak',
  shortName: 'Biswo',
  monogram: 'BN',
  location: 'Bhubaneswar, Odisha',
  coordinates: '20.2961° N, 85.8245° E',
  phone: '+91-7681068964',
  email: 'cr7008biswo@gmail.com',
  cgpa: '9.26 / 10',
  github: 'https://github.com/BiswoFuturist369',
  githubHandle: '@BiswoFuturist369',
  twitter: 'https://x.com/futurax369',
  twitterHandle: '@futurax369',
  heroLead:
    'Building full-stack web experiences, tamper-proof Web3 systems, AI automation pipelines, and quantum image encryption from Bhubaneswar. Scroll to fly through the work.',
  aboutParagraphs: [
    'I am Bisworanjan Nayak — a developer, hackathon builder, and quantum cryptography researcher focused on turning ambitious ideas into resilient, high-craft software.',
    'From programming ESP32 BLE iBeacons and on-device face verification in Kotlin, to encoding images inside Qiskit quantum states with Arnold Cat Map confusion and CNOT diffusion, I love operating across the entire stack.',
    'Outside research and hackathons (PwC Top 30 Finalist, Nirman 5.0 2nd Prize, Hackatron Finalist), I ship bold brand websites, interactive web experiences, and autonomous AI workflows.',
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'urbrand360',
    index: '01',
    title: 'URBrand 360',
    tagline: 'Global creative brand & business consultancy platform engineered for scale.',
    category: 'Live Sites',
    year: '2026',
    status: 'Live Production',
    accent: '#f5df4d',
    accentSecondary: '#111115',
    cardBg: '#f5df4d',
    cardText: '#0a0a0c',
    badgeText: 'BRAND STUDIO',
    url: 'https://www.urbrand360.com/',
    githubUrl: 'https://github.com/BiswoFuturist369',
    stack: ['Next.js', 'React', 'Tailwind CSS', 'Brand Systems', 'AI Automation'],
    summary:
      'Official web platform for URBrand 360 — a global creative brand and business consultancy spanning positioning, commercial marketing, e-commerce growth, backend engineering, and AI automation.',
    highlights: [
      'Designed and shipped a conversion-focused editorial showcase with crisp responsive typography.',
      'Structured multi-service pathways connecting brand strategy, engineering, and AI growth retainers.',
      'Optimized asset delivery and motion choreography for fast global performance.',
    ],
    metrics: [
      { label: 'Deployment', value: 'Custom Domain' },
      { label: 'Focus', value: '360° Studio' },
      { label: 'Stack', value: 'Web + AI' },
    ],
    visualType: 'urbrand',
  },
  {
    id: 'brand-build-grow',
    index: '02',
    title: 'Brand Build Grow',
    tagline: 'Interactive brand-building & digital growth experience deployed on Vercel.',
    category: 'Live Sites',
    year: '2026',
    status: 'Live on Vercel',
    accent: '#3b82f6',
    accentSecondary: '#93c5fd',
    cardBg: '#12295c',
    cardText: '#f4f7ff',
    badgeText: 'GROWTH WEB',
    url: 'https://brand-build-grow.vercel.app/',
    githubUrl: 'https://github.com/BiswoFuturist369',
    stack: ['React', 'Vercel', 'TypeScript', 'Motion UI', 'Responsive Grid'],
    summary:
      'A sleek web experience crafted around the Brand → Build → Grow lifecycle, pairing bold visual pacing with structured service narratives and crisp micro-interactions.',
    highlights: [
      'High-contrast editorial sections guiding founders from identity to launch velocity.',
      'Fluid transitions and interactive call-to-action flows engineered for clarity.',
      'Zero-config continuous deployment on Vercel edge network.',
    ],
    metrics: [
      { label: 'Host', value: 'Vercel Edge' },
      { label: 'Theme', value: 'Launch Ops' },
      { label: 'Status', value: 'Live' },
    ],
    visualType: 'brandgrow',
  },
  {
    id: 'unihack',
    index: '03',
    title: 'UniHack Platform',
    tagline: 'Fast-moving hackathon showcase & builder hub built for rapid collaboration.',
    category: 'Live Sites',
    year: '2025',
    status: 'Live on Vercel',
    accent: '#a855f7',
    accentSecondary: '#38bdf8',
    cardBg: '#181028',
    cardText: '#f4f3ff',
    badgeText: 'HACKATHON HUB',
    url: 'https://unihack-eta.vercel.app/',
    githubUrl: 'https://github.com/BiswoFuturist369',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel', 'UI Architecture'],
    summary:
      'A dedicated hackathon web experience designed to rally student builders, present challenge tracks cleanly, and streamline event onboarding under tight hackathon timelines.',
    highlights: [
      'Built for instant legibility with sharp dark-mode contrast and structured event cards.',
      'Responsive navigation built for both mobile hackathon participants and desktop judges.',
      'Deployed rapidly to Vercel with streamlined production bundling.',
    ],
    metrics: [
      { label: 'Host', value: 'Vercel' },
      { label: 'Format', value: 'Builder Hub' },
      { label: 'Status', value: 'Live' },
    ],
    visualType: 'unihack',
  },
  {
    id: 'outer-space',
    index: '04',
    title: 'Outer Space',
    tagline: 'Interactive cosmic visual web experiment exploring depth, stars, and motion.',
    category: 'Live Sites',
    year: '2025',
    status: 'GitHub Pages',
    accent: '#22d3ee',
    accentSecondary: '#818cf8',
    cardBg: '#06111c',
    cardText: '#e6faff',
    badgeText: 'CREATIVE CODING',
    url: 'https://biswofuturist369.github.io/Outer_space/',
    githubUrl: 'https://github.com/BiswoFuturist369',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Canvas / Motion', 'GitHub Pages'],
    summary:
      'An atmospheric exploration of outer space aesthetics on the web — blending deep obsidian backdrops, celestial motion, and immersive visual storytelling.',
    highlights: [
      'Crafted interactive space-themed visuals with zero heavy framework overhead.',
      'Inspired the cosmic starfield and Z-axis depth pacing of this very portfolio.',
      'Publicly hosted via GitHub Pages for instant global access.',
    ],
    metrics: [
      { label: 'Host', value: 'GH Pages' },
      { label: 'Type', value: 'Interactive' },
      { label: 'Vibe', value: 'Deep Space' },
    ],
    visualType: 'outerspace',
  },
  {
    id: 'upasthithai',
    index: '05',
    title: 'Upasthithai',
    tagline: 'Multi-factor smart attendance system combining BLE iBeacon, GPS geofence, and on-device face verification.',
    category: 'Systems & AI',
    year: '2025',
    status: 'Hardware + Mobile',
    accent: '#10b981',
    accentSecondary: '#34d399',
    cardBg: '#081c15',
    cardText: '#ecfdf5',
    badgeText: 'IOT + ANDROID',
    githubUrl: 'https://github.com/BiswoFuturist369',
    stack: ['Kotlin', 'Android', 'Firebase Realtime DB', 'ESP32', 'BLE iBeacon', 'ML Kit', 'Google Maps API'],
    summary:
      'Eliminates proxy attendance by enforcing a triple-layer verification pipeline: physical classroom ESP32 BLE beacon proximity, GPS geofence validation, and on-device ML Kit face check.',
    highlights: [
      'Built an Android app verifying BLE beacon proximity, GPS geofence, and on-device face check before marking presence.',
      'Programmed an ESP32 iBeacon in Arduino C++ with adjustable transmit power and Wi-Fi OTA firmware updates.',
      'Delivered separate teacher and student dashboards on Firebase Realtime DB with attendance analytics and live entry/exit alerts.',
    ],
    metrics: [
      { label: 'Factors', value: '3-Layer Auth' },
      { label: 'Hardware', value: 'ESP32 BLE' },
      { label: 'Realtime', value: 'Firebase DB' },
    ],
    visualType: 'upasthithai',
  },
  {
    id: 'quantum-encryption',
    index: '06',
    title: 'Quantum Image Encryption',
    tagline: 'Major Project — TrueQCrypt: NEQR quantum state encoding with Arnold Cat Map & CNOT diffusion.',
    category: 'Quantum & Web3',
    year: '2026',
    status: 'Stage 3 in Progress',
    accent: '#38bdf8',
    accentSecondary: '#c084fc',
    cardBg: '#0b1024',
    cardText: '#eef6ff',
    badgeText: 'MAJOR PROJECT',
    githubUrl: 'https://github.com/BiswoFuturist369',
    stack: ['Python', 'Qiskit', 'Aer Simulator', 'NEQR', 'Arnold Cat Map', 'CSWAP', 'CNOT', 'XOR'],
    summary:
      'Multi-stage quantum cryptography research project evolving from classical-seed XOR encryption (QuantumCrypt) into fully reversible quantum-circuit image encryption (TrueQCrypt) with tamper-detecting watermarking.',
    highlights: [
      'Stage 1 — QuantumCrypt: Generated quantum seeds via Qiskit Aer simulator (.pkl) for XOR confusion/diffusion; benchmarked weak randomness due to classical cipher core.',
      'Stage 2 — TrueQCrypt: Encoded images as NEQR quantum states using SWAP/CSWAP Arnold Cat Map confusion and CNOT diffusion inside the quantum circuit.',
      'Reversing the circuit restores the original image exactly while embedding a tamper-detecting watermark. Stage 3 currently in progress.',
    ],
    metrics: [
      { label: 'Encoding', value: 'NEQR State' },
      { label: 'Gates', value: 'CSWAP / CNOT' },
      { label: 'Stage', value: '3 (Active)' },
    ],
    visualType: 'quantum',
  },
  {
    id: 'whatsapp-automation',
    index: '07',
    title: 'WhatsApp Automation Workflow',
    tagline: 'Autonomous customer support agent powered by n8n, Meta Cloud API, Gemini memory, and Google Sheets.',
    category: 'Systems & AI',
    year: '2025',
    status: 'End-to-End Live',
    accent: '#22c55e',
    accentSecondary: '#facc15',
    cardBg: '#0b1912',
    cardText: '#f0fdf4',
    badgeText: 'AI WORKFLOW',
    githubUrl: 'https://github.com/BiswoFuturist369',
    stack: ['n8n', 'WhatsApp Business Cloud API', 'Meta Business Suite', 'Gemini', 'Google Sheets'],
    summary:
      'Production-ready n8n automation pipeline that replies intelligently to live WhatsApp customer enquiries with conversational memory, strict system guardrails, and automated Sheets logging.',
    highlights: [
      'Configured Meta Business Suite app with token-secured WhatsApp Business Cloud API webhooks.',
      'Integrated Google Gemini chat model with a memory layer and system rules to remember names, past questions, and stay on topic.',
      'Logged every enquiry and FAQ response to Google Sheets and validated each node end-to-end with live WhatsApp messages.',
    ],
    metrics: [
      { label: 'LLM', value: 'Gemini + Mem' },
      { label: 'Engine', value: 'n8n Flows' },
      { label: 'Audit', value: 'Google Sheets' },
    ],
    visualType: 'whatsapp',
  },
  {
    id: 'decentralized-voting',
    index: '08',
    title: 'Decentralized Voting App',
    tagline: 'Tamper-proof Solidity smart contract voting dApp tested across 50+ voter scenarios on Goerli.',
    category: 'Quantum & Web3',
    year: '2025',
    status: 'Testnet Verified',
    accent: '#f97316',
    accentSecondary: '#fbbf24',
    cardBg: '#1c1108',
    cardText: '#fff7ed',
    badgeText: 'SOLIDITY DAPP',
    githubUrl: 'https://github.com/BiswoFuturist369',
    stack: ['Solidity', 'Truffle', 'Ganache', 'React.js', 'MetaMask', 'Goerli Testnet'],
    summary:
      'End-to-end decentralized voting system guaranteeing cryptographic integrity, role-based access control, and strict one-vote-per-address enforcement on Ethereum testnet.',
    highlights: [
      'Engineered tamper-proof Solidity smart contracts enforcing RBAC and zero double-voting across every test case.',
      'Authored a Truffle + Ganache test suite simulating 50+ voter scenarios; uncovered and patched 3 critical vulnerabilities before Goerli deployment.',
      'Delivered a React.js + MetaMask frontend spanning candidate registration to live on-chain result tallying.',
    ],
    metrics: [
      { label: 'Scenarios', value: '50+ Tested' },
      { label: 'Security', value: '3 Bugs Fixed' },
      { label: 'Network', value: 'Goerli' },
    ],
    visualType: 'voting',
  },
];

export interface SkillReelChapter {
  id: string;
  mode: 'quantum' | 'blockchain' | 'iot' | 'ai' | 'security' | 'languages';
  index: string;
  title: string;
  shortTitle: string;
  durationSec: number;
  accent: string;
  headline: string;
  description: string;
  tags: string[];
  statA: { label: string; value: string };
  statB: { label: string; value: string };
}

export const SKILL_REELS: SkillReelChapter[] = [
  {
    id: 'reel-quantum',
    mode: 'quantum',
    index: '01',
    title: 'Quantum & Cryptography',
    shortTitle: 'Quantum',
    durationSec: 12,
    accent: '#38bdf8',
    headline: 'Reversible NEQR circuits & Arnold Cat Map confusion.',
    description:
      'Encoding pixel matrices into entangled qubit states using Qiskit Aer Simulator, CSWAP scrambling, and CNOT diffusion gates with tamper-evident watermarking.',
    tags: ['Qiskit', 'Aer Simulator', 'NEQR', 'CSWAP', 'CNOT', 'XOR'],
    statA: { label: 'Research Stage', value: 'Stage 3 Active' },
    statB: { label: 'Restoration', value: 'Exact Inverse' },
  },
  {
    id: 'reel-blockchain',
    mode: 'blockchain',
    index: '02',
    title: 'Blockchain & Web3',
    shortTitle: 'Web3',
    durationSec: 12,
    accent: '#f59e0b',
    headline: 'Tamper-proof smart contracts & decentralized trust.',
    description:
      'Architecting Solidity contracts with RBAC, Truffle + Ganache security simulation suites, IPFS asset layers, and MetaMask-enabled React frontends.',
    tags: ['Solidity', 'Hardhat', 'Truffle', 'Ganache', 'IPFS', 'MetaMask'],
    statA: { label: 'Test Coverage', value: '50+ Scenarios' },
    statB: { label: 'Audit Impact', value: '3 Critical Fixes' },
  },
  {
    id: 'reel-iot',
    mode: 'iot',
    index: '03',
    title: 'IoT, BLE & Android',
    shortTitle: 'IoT / BLE',
    durationSec: 12,
    accent: '#10b981',
    headline: 'Physical presence verified across three sensor layers.',
    description:
      'ESP32 Arduino C++ iBeacon firmware with Wi-Fi OTA updates paired with Kotlin Android apps running GPS geofencing and on-device ML Kit face checks.',
    tags: ['Kotlin', 'ESP32', 'BLE iBeacon', 'ML Kit', 'Firebase', 'Maps API'],
    statA: { label: 'Verification', value: 'BLE + GPS + Face' },
    statB: { label: 'Firmware', value: 'Wi-Fi OTA' },
  },
  {
    id: 'reel-ai',
    mode: 'ai',
    index: '04',
    title: 'AI & Automation',
    shortTitle: 'AI Ops',
    durationSec: 12,
    accent: '#c084fc',
    headline: 'Memory-backed conversational agents & live pipelines.',
    description:
      'Orchestrating n8n workflows, Meta WhatsApp Cloud API, Google Gemini memory layers, Ollama local models, and Claude/Codex agent tooling.',
    tags: ['n8n', 'Gemini', 'Ollama', 'WhatsApp API', 'Claude', 'Codex'],
    statA: { label: 'Pipeline', value: 'End-to-End Live' },
    statB: { label: 'Logging', value: 'Sheets + Webhooks' },
  },
  {
    id: 'reel-security',
    mode: 'security',
    index: '05',
    title: 'Network Security & IAM',
    shortTitle: 'Security',
    durationSec: 12,
    accent: '#fb7185',
    headline: 'Zero-trust identity, RBAC & encrypted packet transit.',
    description:
      'Hardening systems with IAM, JWT authentication, TLS/SSL transport security, VPN tunneling, firewall policies, and smart contract access control.',
    tags: ['IAM', 'RBAC', 'JWT', 'TLS/SSL', 'Firewalls', 'VPN'],
    statA: { label: 'Discipline', value: 'Defense-in-Depth' },
    statB: { label: 'Protocol', value: 'RBAC + Encryption' },
  },
  {
    id: 'reel-languages',
    mode: 'languages',
    index: '06',
    title: 'Languages & Engineering Core',
    shortTitle: 'Core Stack',
    durationSec: 12,
    accent: '#f4f3ef',
    headline: 'Six core languages across systems, web, mobile & chain.',
    description:
      'Fluent in Java (OOP & Multithreading), Python, C++, JavaScript/TypeScript, Solidity, and Kotlin — shipped with Docker, Git, GitHub, and CI/CD.',
    tags: ['Java', 'Python', 'C++', 'JavaScript', 'Solidity', 'Kotlin'],
    statA: { label: 'Academic', value: 'CGPA 9.26/10' },
    statB: { label: 'Delivery', value: 'Docker + CI/CD' },
  },
];

export const SKILL_MATRIX = [
  {
    group: 'Blockchain & Web3',
    items: ['Solidity', 'Hardhat', 'Truffle', 'Ganache', 'IPFS', 'MetaMask', 'Smart Contract Security'],
  },
  {
    group: 'Java & OOP',
    items: ['Abstract Classes', 'Inheritance', 'Polymorphism', 'Multithreading', 'Exception Handling'],
  },
  {
    group: 'Network Security',
    items: ['Network Security', 'IAM (Identity & Access)', 'Auth & Authorization', 'RBAC', 'Firewalls', 'TLS/SSL', 'VPN', 'Encryption'],
  },
  {
    group: 'Languages',
    items: ['Java', 'Python', 'C++', 'JavaScript', 'Solidity', 'Kotlin'],
  },
  {
    group: 'Tools & AI Ecosystem',
    items: ['Git', 'GitHub', 'Docker', 'CI/CD', 'JWT', 'n8n', 'Ollama', 'Ralph Loop', 'Zoo Code', 'Claude', 'Gemini', 'Codex'],
  },
];

export interface HackathonPhoto {
  src: string;
  caption: string;
}

export interface HackathonEntry {
  id: string;
  year: string;
  award: string;
  event: string;
  location: string;
  accent: string;
  description: string;
  metric: string;
  musicMood: 'cyber' | 'victory' | 'midnight';
  photos: HackathonPhoto[];
}

export const HACKATHONS: HackathonEntry[] = [
  {
    id: 'pwc',
    year: '2026',
    award: 'Finalist — Top 30',
    event: 'PwC Fiercest Competitor',
    location: 'AC India Cyber Hackathon',
    accent: '#f5df4d',
    description:
      'Reached the final round and ranked among the top 30 students. Built a minimal dashboard website in 6 hours with teammates I had just met.',
    metric: '6 hrs sprint',
    musicMood: 'cyber',
    photos: [
      { src: '/hackathons/pwc-1.jpg', caption: 'Building under the countdown clock with PwC mentors' },
      { src: '/hackathons/pwc-2.jpg', caption: 'Certificates & proud finish — Fiercest Competitor Top 30' },
      { src: '/hackathons/pwc-3.jpg', caption: 'Post-sprint evening outside PwC AC India' },
      { src: '/hackathons/pwc-4.jpg', caption: 'Core squad holding finalist honors' },
      { src: '/hackathons/pwc-5.jpg', caption: 'Team badges — Deepanshu, Biswo Ranjan Nayak & Vinay' },
    ],
  },
  {
    id: 'nirman',
    year: '2025',
    award: '2nd Prize Winner',
    event: 'Nirman 5.0 Hackathon',
    location: 'Silicon University, Odisha',
    accent: '#10b981',
    description:
      'Led a cross-functional team to 2nd place by delivering a fully functional prototype in 24 hours under live judging pressure.',
    metric: '24 hrs · #2',
    musicMood: 'victory',
    photos: [
      { src: '/hackathons/nirman-1.jpg', caption: 'Team Resolvers ready at Nirman 5th Edition' },
      { src: '/hackathons/nirman-2.jpg', caption: '2nd Place cheque — INR 12,000 win!' },
      { src: '/hackathons/nirman-3.jpg', caption: 'On stage claiming the Nirman 5.0 runner-up trophy' },
    ],
  },
  {
    id: 'bitsindri',
    year: '2025',
    award: 'Finalist',
    event: 'Hackatron 2025',
    location: 'BIT Sindri',
    accent: '#38bdf8',
    description:
      'Reached the final round of a 36-hour hackathon and built an entire application from scratch with end-to-end integration.',
    metric: '36 hrs build',
    musicMood: 'midnight',
    photos: [
      { src: '/hackathons/bitsindri-1.jpg', caption: 'Late-night coding mood — 36-hour build mode' },
      { src: '/hackathons/bitsindri-2.jpg', caption: 'Full team check-in at BIT Sindri' },
      { src: '/hackathons/bitsindri-3.jpg', caption: 'Heads down architecting & debugging the prototype' },
    ],
  },
];

export const CERTIFICATIONS = [
  {
    title: 'Introduction to Git and GitHub',
    issuer: 'Google / Coursera',
    year: '2024',
  },
];
