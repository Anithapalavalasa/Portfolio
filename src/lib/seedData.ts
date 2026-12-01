export const DEFAULT_SKILLS = [
  // Programming
  { id: '1', name: 'Java', category: 'Programming', level: 'Advanced', description: 'Core Java, OOP, Collections, Multithreading, Spring basics', icon: 'java' },
  { id: '2', name: 'Python', category: 'Programming', level: 'Advanced', description: 'Data structures, Scripting, AI/ML libraries, Automation', icon: 'python' },
  { id: '3', name: 'JavaScript', category: 'Programming', level: 'Advanced', description: 'ES6+, Async/Await, DOM manipulation, Web APIs', icon: 'javascript' },

  // Frontend
  { id: '4', name: 'React.js', category: 'Frontend', level: 'Advanced', description: 'Component architecture, Hooks, State management, SPA routing', icon: 'react' },
  { id: '5', name: 'HTML', category: 'Frontend', level: 'Expert', description: 'HTML5 semantic markup, Accessible structures, SEO fundamentals', icon: 'html' },
  { id: '6', name: 'CSS', category: 'Frontend', level: 'Advanced', description: 'CSS3, Responsive layout, Flexbox, CSS Grid, 3D Transforms', icon: 'css' },

  // Backend
  { id: '7', name: 'Node.js', category: 'Backend', level: 'Intermediate', description: 'Runtime, Event-driven architecture, Express.js microservices', icon: 'nodejs' },
  { id: '8', name: 'REST APIs', category: 'Backend', level: 'Advanced', description: 'Endpoint design, JSON payloads, HTTP methods, Auth integration', icon: 'api' },
  { id: '9', name: 'Java Backend Technologies', category: 'Backend', level: 'Intermediate', description: 'Spring framework, Servlets, JDBC, MVC architecture', icon: 'server' },

  // Database
  { id: '10', name: 'MySQL', category: 'Database', level: 'Advanced', description: 'Relational schema design, Complex queries, Indexing, Triggers', icon: 'mysql' },
  { id: '11', name: 'PostgreSQL', category: 'Database', level: 'Intermediate', description: 'Advanced SQL, Relational joins, Transactions, Data integrity', icon: 'postgresql' },

  // Other
  { id: '12', name: 'Data Structures & Algorithms', category: 'Other', level: 'Advanced', description: 'Problem-solving, Arrays, Linked Lists, Trees, Graphs, DP', icon: 'brain' },
  { id: '13', name: 'Git & GitHub', category: 'Other', level: 'Advanced', description: 'Version control, Branching workflows, PRs, Open source', icon: 'git' },
  { id: '14', name: 'AI / ML', category: 'Other', level: 'Intermediate', description: 'Model training pipelines, Computer vision, Classification', icon: 'ai' },
  { id: '15', name: 'Large Language Models', category: 'Other', level: 'Intermediate', description: 'LLM APIs, Prompting workflows, Context management', icon: 'llm' },
  { id: '16', name: 'Prompt Engineering', category: 'Other', level: 'Advanced', description: 'Structured prompt design, Few-shot prompting, Evaluation', icon: 'sparkles' },
];

export const DEFAULT_PROJECTS = [
  {
    id: 'face-recognition-attendance',
    title: 'Face Recognition-Based Attendance System',
    category: 'Full Stack & AI',
    tags: ['Django', 'TypeScript', 'MySQL', 'Face Recognition', 'Geofencing'],
    status: 'Completed',
    completionDate: '2025-10',
    teamMembers: ['Anitha Palavalasa (Lead)'],
    awards: ['Academic Excellence Commendation'],
    shortDescription: 'Secure attendance system with facial recognition, liveness detection, and GPS geofencing verification.',
    longDescription: 'A secure, automated attendance verification platform engineered using Django and TypeScript. It utilizes deep facial feature extraction with real-time liveness detection to prevent photographic spoofing, coupled with location-based geofencing to ensure students and staff can only check in within authorized campus boundaries.',
    problem: 'Traditional attendance methods suffer from proxy attendance, buddy punching, and manual reconciliation errors.',
    solution: 'Designed a dual-verification pipeline requiring active facial liveness detection and GPS geofence checks before registering verified timestamps in MySQL.',
    architecture: 'Client Camera & GPS -> TypeScript Verification UI -> Django REST Backend -> OpenCV / Dlib Liveness & Face Embeddings -> MySQL Relational Storage.',
    techStack: ['Django', 'TypeScript', 'Python', 'OpenCV', 'MySQL', 'Geolocation API', 'Tailwind CSS'],
    screenshots: ['/profile-card.jpg'],
    videoDemo: '',
    githubUrl: 'https://github.com/Anithapalavalasa/Frs',
    liveUrl: 'https://github.com/Anithapalavalasa/Frs',
    features: [
      'Real-time facial feature extraction and anti-spoofing liveness check',
      'Geofencing coordinate calculation ensuring physical classroom presence',
      'Automated attendance analytics and exportable audit logs',
      'Role-based authentication for students, faculty, and administrators'
    ],
    challenges: [
      'Calibrating liveness detection under varying ambient lighting conditions.',
      'Optimizing GPS precision tolerances for dense indoor campus buildings.'
    ],
    lessons: [
      'Combining facial landmarks with blink rate verification eliminates static image attacks.',
      'Server-side geofencing distance validation prevents client-side coordinate spoofing.'
    ],
    improvements: [
      'Incorporate edge-device inference using ONNX runtime.',
      'Support offline attendance queuing with cryptographically signed local tokens.'
    ],
    metrics: {
      'Detection Accuracy': '98.6%',
      'Verification Latency': '< 650ms',
      'Geofence Radius': '50 meters'
    }
  },
  {
    id: 'jntugv-website-redesign',
    title: 'JNTUGV Website Redesign',
    category: 'Frontend & Full Stack',
    tags: ['React.js', 'TypeScript', 'Vite', 'PostgreSQL', 'Tailwind CSS'],
    status: 'Completed',
    completionDate: '2026-08',
    teamMembers: ['Anitha Palavalasa (Core Developer)'],
    awards: ['University Project Showcase'],
    shortDescription: 'Modern university website interface with responsive frontend and administrative features.',
    longDescription: 'A complete modernization of the official Jawaharlal Nehru Technological University Gurajada Vizianagaram website. Engineered with React.js, TypeScript, Vite, and PostgreSQL, providing a high-speed, accessible user experience for academics, notifications, examination portals, and student affairs.',
    problem: 'The legacy university website suffered from slow load times, poor mobile responsiveness, and fragmented content updates.',
    solution: 'Engineered a modern modular frontend architecture with accessible navigation, structured academic calendars, and an intuitive administrative portal for instantaneous announcements.',
    architecture: 'React + TypeScript SPA -> Vite Build Optimization -> REST API Server -> PostgreSQL Database -> CDN Asset Distribution.',
    techStack: ['React.js', 'TypeScript', 'Vite', 'PostgreSQL', 'Tailwind CSS', 'Drizzle ORM'],
    screenshots: ['/profile-card.jpg'],
    videoDemo: '',
    githubUrl: 'https://github.com/Anithapalavalasa/JNTU-REDESIGN.git',
    liveUrl: 'https://github.com/Anithapalavalasa/JNTU-REDESIGN.git',
    features: [
      'Ultra-fast responsive design optimized for mobile and desktop screens',
      'Real-time announcements and downloadable academic calendar feeds',
      'Comprehensive department directories and faculty information hubs',
      'Administrative dashboard for verified content publishing and role control'
    ],
    challenges: [
      'Organizing deep institutional hierarchies into intuitive, accessible navigation.',
      'Ensuring high accessibility standards across all screen resolutions.'
    ],
    lessons: [
      'Component-driven UI libraries ensure visual consistency across large institutional applications.',
      'Database indexing on notification release dates drastically reduces query latencies.'
    ],
    improvements: [
      'Add multi-language accessibility support (Telugu and English).',
      'Integrate an automated student results querying microservice.'
    ],
    metrics: {
      'Page Speed Score': '96 / 100',
      'Mobile Responsiveness': '100%',
      'Active Sections': '15+ Modules'
    }
  },
  {
    id: 'ai-quiz-generator',
    title: 'AI Quiz Generator',
    category: 'AI & Full Stack',
    tags: ['Python', 'LLMs', 'React.js', 'Prompt Engineering', 'REST APIs'],
    status: 'Completed',
    completionDate: '2026-02',
    teamMembers: ['Anitha Palavalasa'],
    awards: [],
    shortDescription: 'AI-powered quiz generation with automatic question creation and certificate issuance.',
    longDescription: 'An intelligent assessment generator that leverages Large Language Models and prompt engineering pipelines to turn textual notes, syllabi, or domain topics into structured, adaptive quizzes with instant evaluation and verifiable certificate generation.',
    problem: 'Educators and learners spend excessive hours manually drafting quiz questions, answer keys, and achievement certificates.',
    solution: 'Engineered an end-to-end pipeline connecting LLM prompt templates with structured JSON schemas to dynamically generate categorized multiple-choice questions, timed tests, and PDF certificates.',
    architecture: 'Topic/Syllabus Input -> LLM Prompt Pipeline -> JSON Schema Validation -> React Assessment UI -> Automated Grading Engine -> Certificate Generator.',
    techStack: ['React.js', 'Python', 'Large Language Models', 'Prompt Engineering', 'Node.js', 'REST APIs'],
    screenshots: ['/profile-card.jpg'],
    videoDemo: '',
    githubUrl: 'https://github.com/Anithapalavalasa',
    liveUrl: '',
    features: [
      'Automatic difficulty-tuned question generation from arbitrary topics',
      'Instant grading system with detailed conceptual explanations',
      'Automated generation of styled completion certificates',
      'Export capabilities for quiz results and assessment analytics'
    ],
    challenges: [
      'Preventing LLM hallucinations in factual STEM test items.',
      'Enforcing strict JSON structure output from generative models.'
    ],
    lessons: [
      'Few-shot prompting with strict pydantic schemas guarantees valid parsing every time.',
      'Dynamic client-side certificate generation reduces server rendering overhead.'
    ],
    improvements: [
      'Integrate voice question delivery for oral examination simulation.',
      'Support collaborative live multiplayer quiz rooms.'
    ],
    metrics: {
      'Quiz Generation Time': '< 3s',
      'JSON Schema Compliance': '99.8%',
      'Question Variety': 'MCQ, True/False, Coding'
    }
  },
  {
    id: 'ai-expense-tracker',
    title: 'AI Expense Tracker',
    category: 'Full Stack & AI',
    tags: ['React.js', 'Node.js', 'NLP', 'OCR', 'MySQL'],
    status: 'Completed',
    completionDate: '2025-12',
    teamMembers: ['Anitha Palavalasa'],
    awards: [],
    shortDescription: 'Expense tracking with NLP-based conversational input, voice/text, and OCR capabilities.',
    longDescription: 'A smart personal finance assistant that allows users to record transactions through conversational text input (e.g., "Paid 450 for coffee and snacks yesterday"), voice dictation, and receipt image OCR parsing into categorized financial ledger entries.',
    problem: 'Manual expense logging is tedious, error-prone, and frequently abandoned due to friction in inputting items manually.',
    solution: 'Built an NLP parser that extracts entity, amount, merchant, and timestamp from conversational text, plus optical character recognition for paper receipts.',
    architecture: 'Voice/Text Input / Receipt Upload -> NLP & OCR Processing Layer -> Node.js API -> MySQL Ledger -> Interactive React Financial Visualizer.',
    techStack: ['React.js', 'Node.js', 'NLP', 'OCR', 'MySQL', 'REST APIs', 'CSS3'],
    screenshots: ['/profile-card.jpg'],
    videoDemo: '',
    githubUrl: 'https://github.com/Anithapalavalasa',
    liveUrl: '',
    features: [
      'Natural language transaction parser extracting category, date, and amount',
      'Receipt photo upload with optical character recognition (OCR)',
      'Voice input transcription for rapid hands-free expense entry',
      'Interactive monthly budget breakdowns and spending analytics'
    ],
    challenges: [
      'Handling multiple currency notations and colloquial Indian phrasing.',
      'Dealing with low-contrast, crumpled paper receipt OCR captures.'
    ],
    lessons: [
      'Preprocessing images with grayscale thresholding improves OCR recognition rates by 40%.',
      'Regex fallback rules back up NLP tokenizers for edge cases.'
    ],
    improvements: [
      'Add automated monthly budget forecasting using linear regression.',
      'Export tax-deductible expense summaries directly to spreadsheet formats.'
    ],
    metrics: {
      'Parsing Precision': '95.2%',
      'Logging Speed': '< 2 seconds',
      'Supported Input Modes': 'Text, Voice, Receipt OCR'
    }
  }
];

export const DEFAULT_EXPERIENCE = [
  {
    id: 'exp1',
    role: 'Node.js & AI/ML Intern',
    organization: 'UpToSkills',
    location: 'Remote',
    startDate: '2026',
    endDate: 'Present',
    description: 'Developed backend services using Node.js and Express, integrated REST APIs, and worked on AI/ML applications involving data processing and model integration.',
    type: 'Internship'
  },
  {
    id: 'exp2',
    role: 'AI & Prompt Engineering Intern',
    organization: 'Vault of Codes',
    location: 'Remote',
    startDate: '2025',
    endDate: '2025',
    description: 'Designed prompts and automated workflows for AI-based applications. Engineered context management and evaluation pipelines for production LLM systems.',
    type: 'Internship'
  },
  {
    id: 'exp3',
    role: 'Java Full Stack Intern',
    organization: 'HMI Solutions',
    location: 'Vizag, India',
    startDate: '2024',
    endDate: '2024',
    description: 'Developed full-stack applications using Java, Spring, MySQL, and frontend technologies. Built robust database queries, REST services, and responsive UI components.',
    type: 'Internship'
  }
];

export const DEFAULT_EDUCATION = [
  {
    id: 'edu1',
    degree: 'B.Tech in Information Technology',
    institution: 'JNTU-GV Vizianagaram',
    location: 'Vizianagaram, Andhra Pradesh',
    startDate: '2024',
    endDate: '2027',
    description: 'Final-year B.Tech Information Technology student focusing on Java Full Stack Development, Data Structures & Algorithms, Distributed Systems, and AI/ML. Maintaining an outstanding academic record.',
    gpa: '8.84 CGPA'
  },
  {
    id: 'edu2',
    degree: 'Diploma in Computer Science',
    institution: 'Government Polytechnic for Women, Srikakulam',
    location: 'Srikakulam, Andhra Pradesh',
    startDate: '2021',
    endDate: '2024',
    description: 'Graduated with distinction (92.45%), establishing a strong core in programming, mathematics, databases, and software design.',
    gpa: '92.45%'
  }
];

export const DEFAULT_ACHIEVEMENTS = [
  {
    id: 'ach1',
    title: 'LeetCode 250+ Problems Solved',
    description: 'Mastered 250+ data structures and algorithms problems across arrays, trees, dynamic programming, and SQL. Awarded SQL 50, Intro to Pandas, and 100 Days badges.',
    date: '2024 – Present',
    category: 'Coding & Algorithms',
    link: 'https://leetcode.com/u/Anithapalavalasa/'
  },
  {
    id: 'ach2',
    title: 'Amaravati Quantum Valley Hackathon (State Level)',
    description: 'Selected participant in the prestigous Amaravati Quantum Valley Hackathon 2025. Worked on Quantum Key Distribution (QKD) protocols for secure data communication.',
    date: '2025',
    category: 'Hackathon',
    link: ''
  },
  {
    id: 'ach3',
    title: 'Community Service Project Coordinator',
    description: 'Authored and coordinated a comprehensive Community Service Project (CSP) at JNTU-GV Vizianagaram, achieving highest grade marks and faculty commendation.',
    date: '2025',
    category: 'Leadership',
    link: ''
  }
];

export const DEFAULT_CERTIFICATES = [
  {
    id: 'cert1',
    title: 'Software Development Engineering',
    organization: 'HackerRank',
    issueDate: 'Verified Credential',
    credentialId: '9f188e942f3d',
    verificationLink: 'https://www.hackerrank.com/certificates/9f188e942f3d',
    category: 'Software Engineering',
    image: '/profile-card.jpg'
  },
  {
    id: 'cert2',
    title: 'JavaScript (Intermediate / Advanced)',
    organization: 'HackerRank',
    issueDate: 'Verified Credential',
    credentialId: '1a1a9d8e70ef',
    verificationLink: 'https://www.hackerrank.com/certificates/1a1a9d8e70ef',
    category: 'Frontend',
    image: '/profile-card.jpg'
  },
  {
    id: 'cert3',
    title: 'SQL (Advanced)',
    organization: 'HackerRank',
    issueDate: 'Verified Credential',
    credentialId: '7e1023fd6acb',
    verificationLink: 'https://www.hackerrank.com/certificates/7e1023fd6acb',
    category: 'Database',
    image: '/profile-card.jpg'
  }
];

export const DEFAULT_BLOGS = [
  {
    id: 'blog1',
    slug: 'optimizing-sql-queries-full-stack-java',
    title: 'Mastering SQL Optimization in Java Full-Stack Applications',
    excerpt: 'Key strategies for query indexing, execution plan analysis, and connection pooling to build high-performance relational backend systems.',
    content: `# Mastering SQL Optimization in Java Full-Stack Applications

Efficient database interaction is critical for enterprise web applications. Here are key patterns I use when designing Java backend services:

## 1. Indexing Strategy
Indexing foreign keys, search filters, and composite query constraints prevents full table scans.

## 2. Preventing N+1 Query Problems
In Hibernate and Spring Data JPA, join fetching and batch processing prevent redundant roundtrips.

## 3. Connection Pooling
HikariCP provides lightning-fast connection allocation with minimal latency.
`,
    coverImage: '/profile-card.jpg',
    tags: ['Java', 'SQL', 'MySQL', 'Backend'],
    published: true,
    date: '2026-04-10',
    views: 180,
    likes: 42
  },
  {
    id: 'blog2',
    slug: 'liveness-detection-face-recognition-systems',
    title: 'Implementing Anti-Spoofing Liveness Detection in Face Recognition',
    excerpt: 'Techniques for defeating static image presentation attacks using micro-expression analysis and blink detection.',
    content: `# Implementing Anti-Spoofing Liveness Detection in Face Recognition

When building attendance systems with biometric authentication, preventing spoof attacks using photos or phone screens is mandatory.

## Liveness Indicators
- Eye aspect ratio (EAR) analysis for natural blink tracking
- Head pose estimation and motion parallax
- Deep learning texture analysis to detect screen reflections and print moiré patterns
`,
    coverImage: '/profile-card.jpg',
    tags: ['AI/ML', 'Computer Vision', 'Django', 'Security'],
    published: true,
    date: '2026-05-18',
    views: 215,
    likes: 58
  }
];

export const DEFAULT_SETTINGS = {
  name: 'Anitha Palavalasa',
  role: 'Java Full Stack Developer | Software Engineer',
  roles: [
    'Java Full Stack Developer',
    'Software Engineer',
    'AI / ML Enthusiast',
    'Problem Solver'
  ],
  email: 'palavalasaanitha1@gmail.com',
  phone: '+91 8919728304',
  location: 'Vizianagaram, Andhra Pradesh, India',
  bio: 'Final-year Information Technology student at JNTU-GV Vizianagaram with hands-on experience in full-stack development, backend systems, and AI-based applications. Skilled in Java, Python, JavaScript, React, Node.js, SQL, and problem solving. Interested in building scalable software solutions and continuously improving technical skills.',
  resumeUrl: '/resume.pdf',
  avatarUrl: '/profile.jpg',
  githubUrl: 'https://github.com/Anithapalavalasa',
  linkedinUrl: 'https://www.linkedin.com/in/anitha-palavalasa',
  leetcodeUrl: 'https://leetcode.com/u/Anithapalavalasa/',
  leetcodeSolved: '250+',
  hackerrankUrl: 'https://www.hackerrank.com/certificates/9f188e942f3d',
  aboutMe: {
    institution: 'JNTU-GV Vizianagaram',
    degree: 'B.Tech in Information Technology (Final Year)',
    cgpa: '8.84 CGPA',
    mission: 'I build scalable web applications, solve challenging problems, and explore intelligent AI-powered solutions.',
    vision: 'To innovate at the intersection of robust enterprise software engineering and intelligent machine learning systems.',
    values: [
      'Problem Solving Mindset',
      'Continuous Learning',
      'Clean Modular Code',
      'Adaptability & Teamwork'
    ]
  },
  theme: {
    accentColor: '#38BDF8', // Sky Blue primary accent
    secondaryAccent: '#0284C7', // Deep Blue secondary accent
    primaryBg: '#FFFFFF',
    secondaryBg: '#F0F9FF',
    textColor: '#0F172A',
    themeMode: 'light',
    fontFamily: 'Inter',
    sectionsVisibility: {
      hero: true,
      about: true,
      skills: true,
      experience: true,
      projects: true,
      achievements: true,
      certificates: true,
      leetcode: true,
      blogs: true,
      contact: true,
      chatbot: true
    }
  },
  adminHash: ''
};
