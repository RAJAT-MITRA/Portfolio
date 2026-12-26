export const PROFILE = {
  name: 'RAJAT MITRA',
  monogram: 'RM',
  roleLine: 'AI/ML Engineer • IoT & Robotics Builder • Unreal Engine & 3D Developer',
  status: 'SYS.ONLINE // KALYANI, IN',
  coords: '22.9751° N // 88.4345° E',
  institution: 'JIS College of Engineering, Kalyani',
  degree: 'B.Tech — Computer Science Technology & AI/ML',
  classOf: 'CLASS OF 2027',
  email: 'mitrarajat.rm@gmail.com',
  phone: '+91 8910696775',
  githubUrl: 'https://github.com/RAJAT-MITRA',
  githubLabel: 'github.com/RAJAT-MITRA',
  linkedinUrl: 'https://www.linkedin.com/in/rajat-mitra-337754295/',
  linkedinLabel: 'linkedin.com/in/rajat-mitra',
  location: 'Kalyani, West Bengal, India',
};

export const PROJECT_CATEGORIES = [
  { id: 'all', label: 'ALL' },
  { id: 'robotics', label: 'ROBOTICS & IOT' },
  { id: 'ai', label: 'AI & SOFTWARE' },
  { id: 'gamedev', label: 'GAME DEV & 3D' },
];

export const PROJECTS = [
  {
    id: 'arc',
    code: 'PRJ_01',
    title: 'ARC',
    subtitle: 'Bio-Inspired Wildfire Monitoring Hexapod',
    category: 'robotics',
    categoryLabel: 'ROBOTICS & IOT',
    year: '2025—26',
    span: 'md:col-span-7',
    visualType: 'image-arc',
    image: '/projects/ARC-cutout.png',
    summary:
      'Bio-inspired wildfire monitoring hexapod/spider robot engineered to traverse rugged forest terrain for early thermal anomaly and smoke telemetry.',
    architecture:
      'Six-legged articulated kinematics with custom hexagonal weight-reduced shells, onboard camera module, environmental sensor bay, and wireless mesh telemetry relay back to command dashboards.',
    stack: ['ESP32', 'Inverse Kinematics', 'Thermal / IR', 'Blender CAD', 'Edge AI'],
    metrics: [
      { label: 'LOCOMOTION', value: '6-DOF HEXAPOD' },
      { label: 'MISSION', value: 'WILDFIRE RECON' },
      { label: 'CHASSIS', value: '3D PRINTED HEX' },
    ],
    repoUrl: 'https://github.com/RAJAT-MITRA',
  },
  {
    id: 'aetms',
    code: 'PRJ_02',
    title: 'AETMS',
    subtitle: 'Advanced Emergency Traffic Management System',
    category: 'robotics',
    categoryLabel: 'ROBOTICS & IOT',
    year: '2025',
    span: 'md:col-span-5',
    visualType: 'svg-aetms',
    image: null,
    summary:
      'Automated emergency corridor routing platform using LoRa long-range RF, Raspberry Pi edge nodes, and GPS-triggered signal preemption.',
    architecture:
      'Decentralized junction nodes built on Raspberry Pi communicate with ambulance transponders via sub-GHz LoRa packets—eliminating cellular latency while dynamically shifting intersection phases along the optimal route.',
    stack: ['Raspberry Pi', 'LoRa RF', 'IoT Systems', 'Python', 'GPS Routing'],
    metrics: [
      { label: 'LINK LAYER', value: 'LoRa MESH' },
      { label: 'EDGE NODE', value: 'RASPBERRY PI' },
      { label: 'MODE', value: 'AUTO PREEMPTION' },
    ],
    repoUrl: 'https://github.com/RAJAT-MITRA',
  },
  {
    id: 'arogyam',
    code: 'PRJ_03',
    title: 'AROGYAM',
    subtitle: 'Ayurvedic Electronic Tongue & Sensor Architecture',
    category: 'robotics',
    categoryLabel: 'ROBOTICS & IOT',
    year: '2025',
    span: 'md:col-span-5',
    visualType: 'image-arogyam',
    image: '/projects/download.png',
    summary:
      'Multi-sensor Ayurvedic electronic tongue hardware platform for objective Rasa analysis and adulteration detection in botanical dravyas.',
    architecture:
      'Custom enclosed benchtop prototype integrating an optical/colorimetric LED ring array, probe chamber, touchscreen HMI dashboard, and ML classification pipeline mapping multi-channel sensor signatures to taste profiles.',
    stack: ['IoT Hardware', 'Multi-Sensor Array', 'Machine Learning', 'Custom Enclosure'],
    metrics: [
      { label: 'DOMAIN', value: 'BIO-SENSING' },
      { label: 'OUTPUT', value: 'RASA PROFILE' },
      { label: 'BUILD', value: 'PHYSICAL UNIT' },
    ],
    repoUrl: 'https://github.com/RAJAT-MITRA',
  },
  {
    id: 'amrp-msmr',
    code: 'PRJ_04',
    title: 'AMRP & MSMR',
    subtitle: 'Agriculture & Modular Swarm Mini-Robots',
    category: 'robotics',
    categoryLabel: 'ROBOTICS & IOT',
    year: '2025—26',
    span: 'md:col-span-7',
    visualType: 'svg-swarm',
    image: null,
    summary:
      'Agriculture Mini-Robot Pod (AMRP) & Modular Swarm Mini-Robot (MSMR) architectures for distributed field sensing, actuation, and coordinated autonomy.',
    architecture:
      'Interchangeable sensor/tool pods mount onto standardized low-power rover chassis. MSMR units exchange pose and task states over peer-to-peer RF so small units cover wide plots cooperatively.',
    stack: ['ESP32', 'Arduino', 'Swarm Logic', 'IoT Telemetry', 'Modular CAD'],
    metrics: [
      { label: 'TOPOLOGY', value: 'MULTI-AGENT' },
      { label: 'PAYLOAD', value: 'SWAPPABLE POD' },
      { label: 'TARGET', value: 'AGRI-TECH' },
    ],
    repoUrl: 'https://github.com/RAJAT-MITRA',
  },
  {
    id: 'no-fake-ai',
    code: 'PRJ_05',
    title: 'NO FAKE AI',
    subtitle: 'AI-Powered Fake News Detection Platform',
    category: 'ai',
    categoryLabel: 'AI & SOFTWARE',
    year: '2025—26',
    span: 'md:col-span-7',
    visualType: 'svg-nofake',
    image: null,
    summary:
      'Full-stack fake news detection web application powered by Python, FastAPI, and React to evaluate claim credibility in real time.',
    architecture:
      'High-throughput FastAPI inference service normalizes incoming headlines and articles, runs NLP classification models, and streams confidence breakdowns with signal explanations directly to a responsive React interface.',
    stack: ['Python', 'FastAPI', 'React', 'Machine Learning', 'NLP'],
    metrics: [
      { label: 'BACKEND', value: 'FASTAPI + PY' },
      { label: 'FRONTEND', value: 'REACT UI' },
      { label: 'ENGINE', value: 'NLP VERIFIER' },
    ],
    repoUrl: 'https://github.com/RAJAT-MITRA',
  },
  {
    id: 'hirehub',
    code: 'PRJ_06',
    title: 'HIREHUB',
    subtitle: 'Full-Stack Recruitment & Hiring Platform',
    category: 'ai',
    categoryLabel: 'AI & SOFTWARE',
    year: '2024—25',
    span: 'md:col-span-5',
    visualType: 'image-hirehub',
    image: '/projects/hirehub.png',
    summary:
      'Full-stack recruitment and hiring platform streamlining technical screening, candidate workflows, and anti-cheat online evaluation sessions.',
    architecture:
      'End-to-end hiring pipeline combining structured role management, SQL-backed candidate records, integrated video interviewing, and automated integrity monitoring signals for fair remote assessment.',
    stack: ['React', 'SQL', 'Python', 'WebRTC', 'Computer Vision'],
    metrics: [
      { label: 'STACK', value: 'FULL-STACK' },
      { label: 'FEATURE', value: 'ANTI-CHEAT' },
      { label: 'WORKFLOW', value: 'INTERVIEW OPS' },
    ],
    repoUrl: 'https://github.com/RAJAT-MITRA',
  },
  {
    id: 'whistle',
    code: 'PRJ_07',
    title: 'WHISTLE',
    subtitle: 'UE5 Psychological Horror w/ Biometric Fear AI',
    category: 'gamedev',
    categoryLabel: 'GAME DEV & 3D',
    year: '2025—26',
    span: 'md:col-span-7',
    visualType: 'svg-whistle',
    image: null,
    summary:
      'First-person horror game built in Unreal Engine 5 featuring AI-driven enemies, environmental puzzle mechanics, and webcam facial-tracking fear scoring.',
    architecture:
      'Adaptive threat loop pairs Unreal Engine 5 behavior-tree enemies and spatial audio cues with a real-time computer vision webcam pipeline that estimates player tension from facial landmarks to modulate pacing and encounters.',
    stack: ['Unreal Engine 5', 'Computer Vision', 'Behavior Trees', 'Blender', 'Python'],
    metrics: [
      { label: 'ENGINE', value: 'UNREAL 5' },
      { label: 'INPUT', value: 'WEBCAM CV' },
      { label: 'METRIC', value: 'FEAR SCORE' },
    ],
    repoUrl: 'https://github.com/RAJAT-MITRA',
  },
  {
    id: 'blender-assets',
    code: 'PRJ_08',
    title: '3D PROTOTYPING & ASSETS',
    subtitle: 'Custom Enclosures, Characters & Blender Renders',
    category: 'gamedev',
    categoryLabel: 'GAME DEV & 3D',
    year: 'ONGOING',
    span: 'md:col-span-5',
    visualType: 'image-blender',
    image: '/projects/CRPSER.png',
    summary:
      'Hard-surface robotics enclosures, stylized game characters, mechanical assemblies, and photorealistic product renders crafted in Blender.',
    architecture:
      'CAD-inspired subdivision and boolean workflows bridging physical 3D printing tolerances for IoT/robotics hardware with PBR texturing and real-time export pipelines into Unreal Engine 5 and WebGL/WebM stages.',
    stack: ['Blender', 'Hard-Surface', 'PBR Shading', '3D Printing', 'Cycles Render'],
    metrics: [
      { label: 'PIPELINE', value: 'BLENDER -> UE5' },
      { label: 'TYPE', value: 'CAD + CHARACTERS' },
      { label: 'OUTPUT', value: 'PRINT & RENDER' },
    ],
    repoUrl: 'https://github.com/RAJAT-MITRA',
  },
];

export const SKILLS_SOFTWARE = [
  {
    pin: 'SW_01',
    name: 'Python',
    role: 'AI / FastAPI / CV',
    icon: 'Terminal',
    bus: 'CORE',
  },
  {
    pin: 'SW_02',
    name: 'Java',
    role: 'OOP & Systems',
    icon: 'Braces',
    bus: 'LANG',
  },
  {
    pin: 'SW_03',
    name: 'C',
    role: 'Firmware & Logic',
    icon: 'Cpu',
    bus: 'LOW-LVL',
  },
  {
    pin: 'SW_04',
    name: 'React',
    role: 'Interactive UI',
    icon: 'Layers',
    bus: 'WEB',
  },
  {
    pin: 'SW_05',
    name: 'SQL',
    role: 'Relational Data',
    icon: 'Database',
    bus: 'DATA',
  },
  {
    pin: 'SW_06',
    name: 'Machine Learning',
    role: 'Models & Analytics',
    icon: 'BrainCircuit',
    bus: 'AI',
  },
  {
    pin: 'SW_07',
    name: 'Computer Vision',
    role: 'Tracking & Detection',
    icon: 'ScanEye',
    bus: 'VISION',
  },
];

export const SKILLS_HARDWARE = [
  {
    pin: 'HW_01',
    name: 'Raspberry Pi',
    role: 'Edge Compute Node',
    icon: 'CircuitBoard',
    bus: 'SBC',
  },
  {
    pin: 'HW_02',
    name: 'Arduino',
    role: 'Sensor Prototyping',
    icon: 'Microchip',
    bus: 'MCU',
  },
  {
    pin: 'HW_03',
    name: 'ESP32',
    role: 'Wi-Fi / BLE / Swarm',
    icon: 'Radio',
    bus: 'WIRELESS',
  },
  {
    pin: 'HW_04',
    name: 'IoT Systems',
    role: 'LoRa & Telemetry',
    icon: 'Wifi',
    bus: 'MESH',
  },
  {
    pin: 'HW_05',
    name: 'Unreal Engine 5',
    role: 'Real-Time Games & AI',
    icon: 'Gamepad2',
    bus: 'ENGINE',
  },
  {
    pin: 'HW_06',
    name: 'Blender',
    role: '3D Assets & Enclosures',
    icon: 'Box',
    bus: '3D CAD',
  },
];

export const TIMELINE_ITEMS = [
  {
    id: 'acpcon',
    nodeCode: 'NODE_01',
    period: '2026',
    tag: 'SPEAKER & WORKSHOP',
    title: 'ACPCON 2026 Speaker',
    organization: '29th Annual Conference · Association of Chest Physicians (WB)',
    description:
      'Delivered a hands-on workshop and technical talk on Kaggle workflows and AI applications in healthcare and pulmonary medicine—bridging reproducible ML pipelines with real clinical datasets.',
    image: '/portrait.png',
    imageAlt: 'Rajat Mitra speaking at ACPCON 2026 Workshop on AI in Pulmonary Medicine',
    imageCaption: 'LIVE // ACPCON 2026 · PULMONARY AI WORKSHOP',
  },
  {
    id: 'tech-defenders',
    nodeCode: 'NODE_02',
    period: 'ACTIVE',
    tag: 'LEADERSHIP & COMMUNITY',
    title: 'Tech Defenders Community',
    organization: 'Technical Leadership & Peer Collaboration',
    description:
      'Driving leadership and peer collaboration across technical initiatives—supporting hands-on engineering sprints, knowledge sharing, and cross-disciplinary hardware/software project builds.',
    logo: '/teams/tdf.png',
    logoAlt: 'Tech Defenders Community emblem',
    highlights: ['Technical Initiatives', 'Peer Collaboration', 'Multidisciplinary Builds'],
  },
  {
    id: 'education',
    nodeCode: 'NODE_03',
    period: '2023 — 2027',
    tag: 'EDUCATION',
    title: 'B.Tech — CST & AI/ML',
    organization: 'JIS College of Engineering, Kalyani',
    description:
      'Pursuing a B.Tech in Computer Science Technology & Artificial Intelligence / Machine Learning (Class of 2027), focusing on intelligent software, embedded IoT robotics, and real-time 3D interactive systems.',
    highlights: ['Class of 2027', 'Kalyani, West Bengal', 'AI/ML Specialization'],
  },
];

export const ADDITIONAL_HONORS = [
  { year: '2025', title: 'Winner — JISTech 2K25', detail: '1st Place Overall' },
  { year: '2024', title: 'Google AI/ML Virtual Internship', detail: 'EduSkills Foundation' },
  { year: '2024', title: '1st Place — 3rd Regional Conclave', detail: 'Eastern Region Students Chapter' },
  { year: '2024–25', title: '1st Runner Up — Yuva Utsav', detail: 'District Level · AIIMS Kalyani' },
];

export const MARQUEE_ITEMS = [
  'ARC HEXAPOD',
  'AETMS · LoRa MESH',
  'AROGYAM E-TONGUE',
  'AMRP & MSMR SWARM',
  'NO FAKE AI',
  'UNREAL ENGINE 5',
  'ACPCON 2026 SPEAKER',
  'BLENDER 3D',
  'KALYANI · IN',
];
