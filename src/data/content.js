export const GITHUB = 'https://github.com/m4rkbello';
export const EMAIL = 'mailto:contact@m4rkbello.dev';

export const TYPING_LINES = [
  'Exploring Artificial Intelligence.',
  'Building MCP Servers & AI Agents.',
  'Designing Agentic Workflows.',
  'Developing Machine Learning Systems.',
  'Connecting AI With Hardware & IoT.',
  'Engineering The Future.',
];

export const FOCUS_BADGES = [
  'Artificial Intelligence',
  'Agentic Systems',
  'Machine Learning',
  'AIoT',
];

export const PROFILE = [
  { label: 'User', value: 'M4RKBELLO' },
  { label: 'Background', value: 'Software Engineering' },
  { label: 'Transition', value: 'AI Systems Engineering' },
  { label: 'Specialization', value: 'Agentic AI & MCP' },
  { label: 'Research', value: 'Machine Learning & Edge AI' },
  { label: 'Hardware', value: 'AIoT & Intelligent Devices' },
  { label: 'Security', value: 'Ethical Hacking & Cybersecurity' },
  { label: 'Creative', value: 'Music Production & Remixing' },
  { label: 'Mindset', value: 'Learn · Experiment · Build · Innovate' },
];

export const AI_CARDS = [
  {
    icon: 'bot',
    title: 'AI & LLM Ecosystem',
    blurb: 'Intelligent systems, autonomous agents, tool orchestration, and AI-powered applications.',
    chips: ['OpenAI', 'Anthropic', 'Google Gemini', 'Ollama', 'Hugging Face'],
  },
  {
    icon: 'plug',
    title: 'MCP: Model Context Protocol',
    chips: ['Model Context Protocol', 'MCP Servers', 'Tool Integration'],
    focus: [
      'MCP Server Development',
      'MCP Client Integration',
      'Tools, Resources & Prompts',
      'AI Tool Calling',
      'Context Management',
      'External API Integration',
      'Secure Agent-to-Tool Communication',
    ],
  },
  {
    icon: 'workflow',
    title: 'Agentic AI & Workflow Orchestration',
    chips: ['LangChain', 'LangGraph', 'CrewAI', 'AutoGen', 'LlamaIndex'],
    focus: [
      'Autonomous AI Agents',
      'Multi-Agent Systems',
      'Agentic Workflow Automation',
      'Retrieval-Augmented Generation (RAG)',
      'AI Memory & Context',
      'Human-in-the-Loop Workflows',
      'Function Calling & Tool Execution',
      'AI Workflow Orchestration',
    ],
  },
  {
    icon: 'brain',
    title: 'Machine Learning & Deep Learning',
    blurb: 'Intelligent models, predictive systems, data processing, and neural networks.',
    chips: ['Python', 'PyTorch', 'TensorFlow', 'scikit-learn', 'Keras', 'NumPy', 'Pandas'],
    focus: [
      'Supervised & Unsupervised Learning',
      'Neural Networks',
      'Deep Learning',
      'Natural Language Processing',
      'Computer Vision',
      'Predictive Analytics',
      'Model Training & Evaluation',
      'Data Preparation & Feature Engineering',
      'Model Deployment & Inference',
    ],
  },
];

export const HARDWARE_CARDS = [
  {
    icon: 'chip',
    title: 'Hardware & Microcontrollers',
    chips: ['Arduino', 'ESP32', 'Raspberry Pi', 'NVIDIA Jetson'],
  },
  {
    icon: 'chip',
    title: 'IoT & Edge AI Technologies',
    chips: ['MQTT', 'Home Assistant', 'Edge AI', 'Linux'],
  },
];

export const HARDWARE_FOCUS = [
  'AI-Powered IoT Devices',
  'Smart Sensors & Embedded Systems',
  'Edge AI & On-Device Inference',
  'Hardware-Software Integration',
  'Real-Time Sensor Data Processing',
  'MQTT Communication',
  'Intelligent Automation',
  'Computer Vision on Edge Devices',
  'Robotics & Autonomous Systems',
];

export const STACK_CARDS = [
  {
    icon: 'code',
    title: 'Programming Languages',
    chips: ['Python', 'JavaScript', 'TypeScript', 'PHP', 'Dart', 'C', 'C++', 'HTML5', 'CSS3'],
  },
  {
    icon: 'layout',
    title: 'Frontend & UI Frameworks',
    chips: [
      'React', 'Next.js', 'Remix', 'Tailwind CSS', 'Mantine',
      'DaisyUI', 'Material UI', 'Ant Design', 'Radix UI', 'CoreUI',
    ],
  },
  {
    icon: 'server',
    title: 'Backend & Mobile',
    chips: ['Laravel', 'Node.js', 'Express.js', 'Flask', 'Django', 'React Native', 'Expo', 'Flutter'],
  },
  {
    icon: 'database',
    title: 'Database & Infrastructure',
    chips: ['MySQL', 'PostgreSQL', 'MongoDB', 'Redis', 'Firebase', 'Supabase', 'SQLite'],
  },
  {
    icon: 'shield',
    title: 'Cybersecurity & Ethical Hacking',
    blurb: 'Security research, penetration testing, and vulnerability assessment.',
    chips: ['Burp Suite', 'Nmap', 'Hydra', 'Kali Linux'],
    focus: [
      'Web Application Security',
      'SQL Injection & XSS Testing',
      'Network Discovery & Scanning',
      'Password Security Auditing',
      'Honeypots & Threat Monitoring',
      'DDoS Resilience & Mitigation',
    ],
    note: 'Security research and testing in authorized environments only.',
  },
  {
    icon: 'music',
    title: 'Creative Technology & Music',
    blurb: 'Music production, remixing, audio editing, and sound design.',
    chips: ['FL Studio', 'Figma', 'Adobe Photoshop', 'Adobe Illustrator'],
  },
];

export const PROJECTS = [
  {
    title: 'Institutional SIMS & LMS Suite',
    category: 'Enterprise Web',
    description:
      'Student Information and Learning Management platforms featuring billing ledgers, grading sheets, clearance workflows, and QR-based event attendance tracking.',
    tags: ['Laravel', 'React', 'Tailwind CSS', 'MySQL'],
    href: GITHUB,
  },
  {
    title: 'TremorPH',
    category: 'Mobile App',
    description:
      'Real-time Philippine earthquake monitoring mobile application powered by Supabase Realtime and Google OAuth authentication.',
    tags: ['React Native', 'Expo', 'Supabase', 'OAuth'],
    href: GITHUB,
  },
  {
    title: 'Centsible (centsibleph)',
    category: 'Mobile FinTech',
    description:
      'Cross-platform personal expense tracker engineered with Expo Router and NativeWind for fast daily logging and clear budget views.',
    tags: ['React Native', 'Expo Router', 'NativeWind', 'TypeScript'],
    href: GITHUB,
  },
  {
    title: 'PH PSGC & Zip Codes API',
    category: 'Open Source NPM',
    description:
      'Published npm utility and JSON dataset providing Philippine regions, provinces, municipalities, barangays, and zip codes for web forms.',
    tags: ['TypeScript', 'NPM', 'JSON', 'Open Source'],
    href: 'https://www.npmjs.com/package/philippines-regions-provinces-municipalities-barangays-zipcodes-api',
  },
];

export const EXPERIENCE = [
  {
    role: 'Senior Full-Stack Web & Mobile Developer',
    company: 'Advanced Infinit Technology Solutions Inc. / InfinIT Solutions',
    period: 'Present',
    summary:
      'Architects and maintains institutional SIMS, LMS, student billing ledgers, grading sheets, clearance workflows, and QR-based attendance systems.',
  },
  {
    role: 'Print Media & Graphic Designer',
    company: 'TCentro Studio Montevista',
    period: 'Jun 2018 – Sep 2021',
    summary:
      'Handled layout design, tarpaulin printing, photo retouching and restoration, ID cards, invitations, and commercial print assets.',
  },
  {
    role: 'Encoder & Graphic Designer (WIP Intern)',
    company: 'Davao del Norte Electric Cooperative, Inc. (DANECO)',
    period: 'Feb 2018 – Apr 2018',
    summary:
      'Managed data encoding, customer service documentation, and Adobe Photoshop graphics production.',
  },
];

// GitHub analytics (external image services; green-on-black to match the site)
const U = 'm4rkbello';
export const GH_IMAGES = {
  stats: `https://github-readme-stats.vercel.app/api?username=${U}&show_icons=true&include_all_commits=true&bg_color=000000&title_color=00FF00&text_color=FFFFFF&icon_color=00FF00&border_color=00FF0040&border_radius=12`,
  streak: `https://streak-stats.demolab.com?user=${U}&background=000000&border=00FF0040&ring=00FF00&fire=00FF00&currStreakLabel=00FF00&currStreakNum=FFFFFF&sideNums=00FF00&sideLabels=FFFFFF&dates=FFFFFF&border_radius=12`,
  activity: `https://github-readme-activity-graph.vercel.app/graph?username=${U}&bg_color=000000&color=00FF00&line=00FF00&point=FFFFFF&area=true&area_color=00FF00&hide_border=true`,
  chart: `https://ghchart.rshah.org/00FF00/${U}`,
  langs: `https://github-readme-stats.vercel.app/api/top-langs/?username=${U}&layout=compact&bg_color=000000&title_color=00FF00&text_color=FFFFFF&border_color=00FF0040&border_radius=12`,
};

export const DIRECTION = [
  { verb: 'Explore', target: 'Artificial Intelligence' },
  { verb: 'Build', target: 'MCP Servers & AI Agents' },
  { verb: 'Orchestrate', target: 'Agentic Workflows' },
  { verb: 'Experiment', target: 'Machine Learning' },
  { verb: 'Connect', target: 'AI Hardware & IoT' },
  { verb: 'Innovate', target: 'Intelligent Real-World Systems' },
];