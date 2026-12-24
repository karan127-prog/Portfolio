export const profile = {
  name: 'Karan Kumar',
  firstName: 'KARAN',
  lastName: 'KUMAR',
  monogram: 'KK',
  headline: 'Computer Science Student',
  rotatingRoles: ['DEVELOPER', 'STUDENT', 'BUILDER'],
  location: 'Rewari, Haryana',
  fullLocation: 'Rewari, Haryana, India',
  university: 'Raffles University',
  universityLocation: 'Neemrana, Rajasthan',
  degree: 'B.Tech in Computer Science',
  graduationYear: '2029',
  email: 'karank55509@gmail.com',
  // Live deployed Render URL
  siteUrl: 'https://portfolio-d8mv.onrender.com/',
  photo: '/karan.jpg',
  aboutHeadline:
    'I am a Computer Science student turning everyday ideas into sharp, functional software and data-driven web experiences.',
  aboutBody:
    "I live in Rewari, Haryana and study B.Tech in Computer Science at Raffles University in Neemrana (Class of 2029). I learn by shipping real projects—from multi-user personal finance platforms and NumPy forecasting tools to instant-access safety web apps and collaborative coding workspaces.",
  socials: {
    github: 'https://github.com/karan127-prog',
    linkedin: 'https://www.linkedin.com/in/karan-kumar-28898338a/',
    instagram: 'https://www.instagram.com/singh_rajput_7_7/',
  },
};

export const capabilities = [
  {
    index: '01',
    title: 'DEVELOP',
    subtitle: 'Web, AI & Backend Software',
    description:
      'Building clean, responsive web applications, AI workspaces, and backend APIs—from FastAPI and Flask dashboards to interactive HTML, CSS, and JavaScript interfaces.',
    tools: ['Python', 'FastAPI', 'Flask', 'JavaScript', 'HTML', 'CSS', 'SQL'],
  },
  {
    index: '02',
    title: 'ENGINEER',
    subtitle: 'Core CS & Data Analytics',
    description:
      'Solving algorithmic problems with strong fundamentals in C, C++, and Java while turning raw financial data into charts, forecasts, and PDF/Excel reports.',
    tools: ['C', 'C++', 'Java', 'Pandas', 'NumPy', 'Matplotlib', 'ReportLab'],
  },
  {
    index: '03',
    title: 'PRESENT',
    subtitle: 'Reporting & Productivity',
    description:
      'Organizing insights clearly through structured spreadsheets, automated workbook exports, and concise technical presentations.',
    tools: ['Microsoft Excel', 'PowerPoint', 'openpyxl', 'CSV', 'Git', 'GitHub'],
  },
];

export const journey = [
  {
    year: '2029',
    role: 'B.Tech in Computer Science',
    place: 'Raffles University, Neemrana',
    tag: '2025 — 2029 · Living in Rewari',
    summary:
      'Expected graduation from Raffles University, Neemrana. Focusing on programming fundamentals, databases, data analysis, and shipping real-world software projects alongside coursework.',
  },
  {
    year: '2026',
    role: 'AI & Full-Stack Finance Platforms',
    place: 'NEURON AI, FINORA & HomeFi',
    tag: 'Deployed Live',
    summary:
      'Built NEURON AI (FastAPI personal AI workspace with multi-format document reading & swappable Gemini/Ollama brains), FINORA (Flask + SQL finance SaaS), and HomeFi Web & CLI.',
  },
  {
    year: '2026',
    role: 'Safety & Collaborative Web Apps',
    place: 'SafeStep & Chat/Code Workspace',
    tag: 'Deployed Live',
    summary:
      'Shipped SafeStep live on Vercel—a student & women commute safety guardian featuring simulated calls, SOS siren, and GPS alerts—plus a group coding & chat platform.',
  },
];

export const projects = [
  {
    id: 'neuron-ai',
    index: '01',
    title: 'NEURON AI',
    category: 'AI Workspace · FastAPI',
    year: '2026',
    icon: 'cpu',
    accent: 'from-[#221a35] via-[#13111c] to-[#0a0a0e]',
    description:
      'Personal AI assistant web app built with Python + FastAPI featuring user login/sign-up, accurate grounded Q&A with file citations, multi-format document & image reading, and swappable AI brains.',
    highlights: [
      'Reads Images, PDFs (with Gemini vision fallback for scanned PDFs), Word (.docx), Excel/CSV (exact Python-computed stats), and Text/Code files',
      'Swappable AI brains: Google Gemini, 100% offline Ollama privacy mode, and OpenAI-compatible APIs (NVIDIA NIM, OpenRouter, Groq)',
      'Drag-and-drop file workspace with user authentication and grounded file citations',
    ],
    images: [
      { src: '/projects/neuron-ai-1.svg', caption: 'Grounded AI Chat Workspace with Exact Python Spreadsheet Stats' },
      { src: '/projects/neuron-ai-2.svg', caption: 'Swappable AI Brains (Gemini / Ollama / OpenAI-Style) & File Engine' },
    ],
    tech: ['Python', 'FastAPI', 'JavaScript', 'HTML', 'CSS', 'Gemini API', 'Ollama'],
    github: 'https://github.com/karan127-prog/NEURON-AI',
    live: 'https://neuron-ai-5c2w.onrender.com/',
  },
  {
    id: 'safestep',
    index: '02',
    title: 'SafeStep',
    category: 'Safety · Live Web App',
    year: '2026',
    icon: 'shield',
    accent: 'from-[#352052] via-[#1c132b] to-[#0f0b14]',
    description:
      'Women & Student Commute Safety Guardian — instant-access web protection with fake incoming call simulation, high-decibel SOS siren, visual strobe, live GPS WhatsApp alert, and journey tracking.',
    highlights: [
      'Realistic fake incoming call simulator with synthesized DTMF ringtones & voice scripts',
      'Emergency SOS siren, visual strobe light, and direct helpline speed dials (112, 1091, 100, 108)',
      '1-tap live GPS WhatsApp SOS alert and commute journey tracker with safe-arrival check-in',
    ],
    images: [
      { src: '/projects/safestep-1.svg', caption: 'Fake Incoming Call Simulator, SOS Siren & Helpline Dials' },
      { src: '/projects/safestep-2.svg', caption: 'Commute Journey Tracker & Live GPS WhatsApp Sharing' },
    ],
    tech: ['JavaScript', 'HTML', 'CSS', 'Vite', 'Web Audio API', 'Geolocation'],
    github: 'https://github.com/karan127-prog/safestep',
    live: 'https://safestep-gamma-henna.vercel.app',
  },
  {
    id: 'finora',
    index: '03',
    title: 'FINORA',
    category: 'Full-Stack · SaaS',
    year: '2026',
    icon: 'wallet',
    accent: 'from-[#282147] via-[#171225] to-[#0f0b14]',
    description:
      'Personal finance & budget management SaaS platform with multi-user auth, INR KPI dashboards, category budget alerts, savings goals, recurring bills, financial calendar, and branded PDF/CSV exports.',
    highlights: [
      'Multi-user authentication with password hashing and isolated per-user financial records',
      'Category-wise budget planner with live warning thresholds and savings goal meters',
      'Automated PDF financial statements via ReportLab and CSV exports with MySQL/SQLite support',
    ],
    images: [
      { src: '/projects/finora-1.svg', caption: 'Executive INR Dashboard, Bar & Doughnut Analytics' },
      { src: '/projects/finora-2.svg', caption: 'Category Budget Planner, Financial Calendar & Goals' },
    ],
    tech: ['Python', 'Flask', 'SQL', 'Chart.js', 'ReportLab', 'Java'],
    github: 'https://github.com/karan127-prog/finora',
    live: 'https://finora-stpt.onrender.com',
  },
  {
    id: 'homefi-web',
    index: '04',
    title: 'HomeFi Web',
    category: 'Web App · Analytics',
    year: '2026',
    icon: 'chart',
    accent: 'from-[#2f1e42] via-[#181122] to-[#0f0b14]',
    description:
      'Personal finance & budget analyzer built as a Flask web app featuring interactive charts, expense forecasting, and smart saving tips directly in the browser.',
    highlights: [
      'Interactive browser-based spending breakdown and trend charts',
      'Expense forecasting and actionable smart savings recommendations',
      'Powered by a Python Flask backend with clean HTML, CSS, and JavaScript views',
    ],
    images: [
      { src: '/projects/homefi-web-1.svg', caption: 'Spending Trend Charts, Forecast & Smart Tips' },
      { src: '/projects/homefi-web-2.svg', caption: 'Budget vs Actual Category Progress Breakdown' },
    ],
    tech: ['Python', 'Flask', 'HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/karan127-prog/HomeFi-web',
    live: 'https://homefi-web.onrender.com',
  },
  {
    id: 'chat-code',
    index: '05',
    title: 'Chat & Code Space',
    category: 'Collaboration · Web',
    year: '2026',
    icon: 'code',
    accent: 'from-[#242042] via-[#141223] to-[#0f0b14]',
    description:
      'Collaborative web workspace where groups can chat and build coding projects together, packaged with Docker support for easy deployment.',
    highlights: [
      'Group communication paired with collaborative project workflow in one web app',
      'Includes Dockerfile setup for repeatable containerized deployment',
      'Live hosted on Render for instant access from any browser',
    ],
    images: [
      { src: '/projects/chat-code-1.svg', caption: 'Split Team Chat & Collaborative Code Editor' },
      { src: '/projects/chat-code-2.svg', caption: 'Active Project Rooms & Docker Deployment View' },
    ],
    tech: ['JavaScript', 'HTML', 'CSS', 'Docker'],
    github: 'https://github.com/karan127-prog/chatting-and-coding-website',
    live: 'https://chatting-and-coding-website-1.onrender.com',
  },
  {
    id: 'homefi-cli',
    index: '06',
    title: 'HomeFi CLI',
    category: 'Python · Data Science',
    year: '2026',
    icon: 'terminal',
    accent: 'from-[#331c45] via-[#1a1124] to-[#0f0b14]',
    description:
      'Modular Python CLI analyzer using pure NumPy linear regression for expense forecasting, 7 dark matplotlib charts, Indian Old vs New tax comparison, and PDF/Excel report generation.',
    highlights: [
      'Pure NumPy linear regression expense forecasting using np.polyfit()',
      'Indian income tax regime comparison (Old vs New) with 80C/80D/HRA deductions',
      'Exports multi-page ReportLab PDF reports and 4-sheet openpyxl Excel workbooks',
    ],
    images: [
      { src: '/projects/homefi-cli-1.svg', caption: 'Terminal Menu & Overall Financial Summary' },
      { src: '/projects/homefi-cli-2.svg', caption: 'NumPy Regression Forecast & Old vs New Tax Helper' },
    ],
    tech: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Excel'],
    github: 'https://github.com/karan127-prog/HomeFi',
    live: null,
  },
  {
    id: 'date-time-app',
    index: '07',
    title: 'Date & Time App',
    category: 'Flask · Micro-App',
    year: '2026',
    icon: 'clock',
    accent: 'from-[#291e3e] via-[#151120] to-[#0f0b14]',
    description:
      'Minimalist dark-mode live clock and date web app powered by a Flask JSON API (/api/time) with Pandas timestamps and crisp tabular numerals.',
    highlights: [
      'Flask JSON API (/api/time) serving live Pandas timestamps every second',
      'Minimalist dark UI with tabular numeric typography so digits never jitter',
      'Lightweight single-file Flask architecture with clean frontend refresh',
    ],
    images: [
      { src: '/projects/datetime-1.svg', caption: 'Minimalist Dark-Mode Live Clock Interface' },
      { src: '/projects/datetime-2.svg', caption: 'Flask /api/time JSON API Response Structure' },
    ],
    tech: ['Python', 'Flask', 'Pandas', 'JavaScript', 'CSS'],
    github: 'https://github.com/karan127-prog/Date-and-Time-app',
    live: null,
  },
];

export const techOrbs = [
  { name: 'Python', size: 'lg', delay: 0, accent: true },
  { name: 'JavaScript', size: 'lg', delay: 0.4, accent: true },
  { name: 'C++', size: 'md', delay: 0.8, accent: false },
  { name: 'Java', size: 'md', delay: 1.2, accent: false },
  { name: 'HTML', size: 'md', delay: 0.3, accent: false },
  { name: 'CSS', size: 'md', delay: 0.9, accent: false },
  { name: 'SQL', size: 'lg', delay: 0.6, accent: true },
  { name: 'C', size: 'sm', delay: 1.5, accent: false },
  { name: 'Flask', size: 'md', delay: 0.2, accent: true },
  { name: 'FastAPI', size: 'md', delay: 0.85, accent: true },
  { name: 'Excel', size: 'md', delay: 0.7, accent: false },
  { name: 'PowerPoint', size: 'md', delay: 1.3, accent: false },
  { name: 'Pandas', size: 'sm', delay: 0.5, accent: false },
  { name: 'NumPy', size: 'sm', delay: 1.0, accent: false },
  { name: 'Git', size: 'sm', delay: 1.1, accent: false },
];
