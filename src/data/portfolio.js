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
    "I'm a Computer Science student who likes building useful websites, Python tools, and small apps for everyday problems.",
  aboutBody:
    "I'm from Rewari, Haryana, and currently doing my B.Tech in Computer Science at Raffles University, Neemrana (batch of 2029). I learn best by actually building things instead of just reading about them. Most of my work includes web apps, personal finance trackers, Python scripts, and AI tools that I've put up on GitHub, Render, and Vercel.",
  socials: {
    github: 'https://github.com/karan127-prog',
    linkedin: 'https://www.linkedin.com/in/karan-kumar-28898338a/',
    instagram: 'https://www.instagram.com/singh_rajput_7_7/',
  },
};

export const capabilities = [
  {
    index: '01',
    title: 'WEB & APPS',
    subtitle: 'Frontend, Backend & AI',
    description:
      'I build websites and simple APIs using Python (FastAPI and Flask), HTML, CSS, JavaScript, and SQL. When a project needs AI, I connect it to Gemini or local Ollama.',
    tools: ['Python', 'FastAPI', 'Flask', 'JavaScript', 'HTML', 'CSS', 'SQL'],
  },
  {
    index: '02',
    title: 'CODE & DATA',
    subtitle: 'Core Languages & Python',
    description:
      'I write code in C, C++, Java, and Python for classes and problem solving. For data projects, I use Pandas, NumPy, Matplotlib, and ReportLab to analyze numbers and generate charts or PDFs.',
    tools: ['C', 'C++', 'Java', 'Pandas', 'NumPy', 'Matplotlib', 'ReportLab'],
  },
  {
    index: '03',
    title: 'REPORTS',
    subtitle: 'Spreadsheets & Slides',
    description:
      'I use Excel and PowerPoint to organize data, make summary sheets, and put together clear presentations. With openpyxl in Python, I also automate exporting Excel files.',
    tools: ['Microsoft Excel', 'PowerPoint', 'openpyxl', 'CSV', 'Git', 'GitHub'],
  },
];

export const journey = [
  {
    year: '2029',
    role: 'B.Tech in Computer Science',
    place: 'Raffles University, Neemrana',
    tag: '2025 - 2029 · From Rewari',
    summary:
      'Studying Computer Science in Neemrana while living in Rewari. Focusing on programming basics, databases, Python, and building side projects alongside college classes.',
  },
  {
    year: '2026',
    role: 'AI & Finance Projects',
    place: 'NEURON AI, FINORA & HomeFi',
    tag: 'Live Online',
    summary:
      'Built NEURON AI (a FastAPI chat app that reads uploaded files and works with Gemini or offline Ollama), FINORA (a Flask and SQL budget tracker), and both the web and terminal versions of HomeFi.',
  },
  {
    year: '2026',
    role: 'Safety & Coding Web Apps',
    place: 'SafeStep & Chat/Code Space',
    tag: 'Live Online',
    summary:
      'Put SafeStep live on Vercel for students and women who commute alone, with a fake call screen, SOS siren, and GPS WhatsApp alert. Also built a shared group chat and coding site.',
  },
];

export const projects = [
  {
    id: 'neuron-ai',
    index: '01',
    title: 'NEURON AI',
    category: 'AI App · FastAPI',
    year: '2026',
    icon: 'cpu',
    accent: 'from-[#221a35] via-[#13111c] to-[#0a0a0e]',
    description:
      'A personal AI chat app made with Python and FastAPI. You can sign up, upload files, ask questions about them, and switch between Gemini, offline Ollama, or other OpenAI-style APIs.',
    highlights: [
      'Reads images, PDFs (including scanned ones via Gemini vision), Word docs, Excel/CSV sheets, and text or code files',
      'Lets you switch between Google Gemini, offline Ollama, and APIs like NVIDIA NIM, OpenRouter, or Groq',
      'Drag-and-drop uploads with login/sign-up and citations showing which file an answer came from',
    ],
    images: [
      { src: '/projects/neuron-ai-1.svg', caption: 'Chat screen answering questions from spreadsheet data' },
      { src: '/projects/neuron-ai-2.svg', caption: 'Model switcher for Gemini, Ollama, and other APIs' },
    ],
    tech: ['Python', 'FastAPI', 'JavaScript', 'HTML', 'CSS', 'Gemini API', 'Ollama'],
    github: 'https://github.com/karan127-prog/NEURON-AI',
    live: 'https://neuron-ai-5c2w.onrender.com/',
  },
  {
    id: 'safestep',
    index: '02',
    title: 'SafeStep',
    category: 'Safety · Web App',
    year: '2026',
    icon: 'shield',
    accent: 'from-[#352052] via-[#1c132b] to-[#0f0b14]',
    description:
      'A commute safety website for women and students. It gives quick access to a fake incoming call, a loud SOS siren, flashing screen light, live GPS WhatsApp alert, and a simple trip tracker.',
    highlights: [
      'Fake incoming call screen with built-in ringtone audio and short voice scripts',
      'Loud SOS siren, flashing screen strobe, and quick buttons for helplines (112, 1091, 100, 108)',
      'One-tap WhatsApp alert with live GPS location and a safe-arrival check-in timer',
    ],
    images: [
      { src: '/projects/safestep-1.svg', caption: 'Fake call screen, SOS siren, and helpline buttons' },
      { src: '/projects/safestep-2.svg', caption: 'Trip tracker and one-tap WhatsApp GPS alert' },
    ],
    tech: ['JavaScript', 'HTML', 'CSS', 'Vite', 'Web Audio API', 'Geolocation'],
    github: 'https://github.com/karan127-prog/safestep',
    live: 'https://safestep-gamma-henna.vercel.app',
  },
  {
    id: 'finora',
    index: '03',
    title: 'FINORA',
    category: 'Web App · Finance',
    year: '2026',
    icon: 'wallet',
    accent: 'from-[#282147] via-[#171225] to-[#0f0b14]',
    description:
      'A multi-user personal finance website built with Flask and SQL. Users can sign in, track income and expenses in INR, set monthly budgets, follow savings goals, and download PDF or CSV reports.',
    highlights: [
      'Separate accounts with hashed passwords so each user only sees their own records',
      'Category budgets with warnings when spending gets close to the limit, plus savings goal tracking',
      'Exports PDF statements with ReportLab and CSV files, supporting both MySQL and SQLite',
    ],
    images: [
      { src: '/projects/finora-1.svg', caption: 'Main dashboard with INR totals and spending charts' },
      { src: '/projects/finora-2.svg', caption: 'Budget planner, bill calendar, and savings goals' },
    ],
    tech: ['Python', 'Flask', 'SQL', 'Chart.js', 'ReportLab', 'Java'],
    github: 'https://github.com/karan127-prog/finora',
    live: 'https://finora-stpt.onrender.com',
  },
  {
    id: 'homefi-web',
    index: '04',
    title: 'HomeFi Web',
    category: 'Web App · Flask',
    year: '2026',
    icon: 'chart',
    accent: 'from-[#2f1e42] via-[#181122] to-[#0f0b14]',
    description:
      'The web version of my HomeFi budget project, built with Flask. It shows spending charts, basic expense predictions, and simple saving tips right in the browser.',
    highlights: [
      'Interactive charts to see where money is going over time',
      'Basic expense forecast and practical tips for saving more',
      'Runs on a Python Flask backend with plain HTML, CSS, and JavaScript pages',
    ],
    images: [
      { src: '/projects/homefi-web-1.svg', caption: 'Spending chart, forecast, and saving tips' },
      { src: '/projects/homefi-web-2.svg', caption: 'Budget vs actual spending by category' },
    ],
    tech: ['Python', 'Flask', 'HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/karan127-prog/HomeFi-web',
    live: 'https://homefi-web.onrender.com',
  },
  {
    id: 'chat-code',
    index: '05',
    title: 'Chat & Code Space',
    category: 'Web App · Group Chat',
    year: '2026',
    icon: 'code',
    accent: 'from-[#242042] via-[#141223] to-[#0f0b14]',
    description:
      'A simple website where a group can chat and work on code together in one place. I also added a Dockerfile so it is easy to run and host anywhere.',
    highlights: [
      'Combines group chat and a shared coding area on one page',
      'Includes a Dockerfile so it can be deployed easily',
      'Hosted live on Render so anyone can open it from a browser',
    ],
    images: [
      { src: '/projects/chat-code-1.svg', caption: 'Side-by-side group chat and code editor' },
      { src: '/projects/chat-code-2.svg', caption: 'Project rooms list and Docker setup' },
    ],
    tech: ['JavaScript', 'HTML', 'CSS', 'Docker'],
    github: 'https://github.com/karan127-prog/chatting-and-coding-website',
    live: 'https://chatting-and-coding-website-1.onrender.com',
  },
  {
    id: 'homefi-cli',
    index: '06',
    title: 'HomeFi CLI',
    category: 'Python · Terminal Tool',
    year: '2026',
    icon: 'terminal',
    accent: 'from-[#331c45] via-[#1a1124] to-[#0f0b14]',
    description:
      'A terminal-based Python tool for checking personal finances. It uses NumPy linear regression to estimate future expenses, creates 7 matplotlib charts, compares Indian Old vs New tax regimes, and exports PDF and Excel reports.',
    highlights: [
      'Forecasts expenses using linear regression in NumPy (np.polyfit)',
      'Compares Old and New Indian tax regimes with 80C, 80D, and HRA deductions',
      'Saves multi-page PDF reports (ReportLab) and 4-sheet Excel workbooks (openpyxl)',
    ],
    images: [
      { src: '/projects/homefi-cli-1.svg', caption: 'Terminal menu and overall spending summary' },
      { src: '/projects/homefi-cli-2.svg', caption: 'NumPy forecast graph and tax comparison' },
    ],
    tech: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Excel'],
    github: 'https://github.com/karan127-prog/HomeFi',
    live: null,
  },
  {
    id: 'date-time-app',
    index: '07',
    title: 'Date & Time App',
    category: 'Flask · Small App',
    year: '2026',
    icon: 'clock',
    accent: 'from-[#291e3e] via-[#151120] to-[#0f0b14]',
    description:
      'A clean dark-mode clock and date page made with Flask. It gets the current time from a small /api/time JSON route using Pandas and keeps the numbers aligned so they do not jump around.',
    highlights: [
      'Small Flask route (/api/time) returning current Pandas timestamps every second',
      'Simple dark screen with equal-width numbers so the clock stays steady',
      'Lightweight single-file Flask app that updates smoothly',
    ],
    images: [
      { src: '/projects/datetime-1.svg', caption: 'Dark-mode live clock and date screen' },
      { src: '/projects/datetime-2.svg', caption: 'JSON response from the /api/time route' },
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
