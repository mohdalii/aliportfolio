export const PROFILE = {
  name: 'MOHAMMED ALI',
  roles: [
    'AI Developer',
    'Full Stack Engineer',
    'React Developer',
    'Machine Learning Engineer',
    'Problem Solver',
  ],
  titles: ['Computer Science Engineer', 'AI Engineer', 'Full Stack Developer', 'Machine Learning Enthusiast'],
  tagline:
    'Building intelligent, beautiful, and performant software at the intersection of AI and modern web.',
  email: 'aliahya17@gmail.com',
  phone: '+91 9686732800',
  location: 'India',
  github: 'https://github.com/mohdalii',
  resumeUrl: '/ali.pdf',
};

export const SOCIALS = [
  { label: 'GitHub', href: 'https://github.com/mohdalii', icon: 'github' },
  { label: 'Email', href: 'mailto:aliahya17@gmail.com', icon: 'mail' },
  { label: 'Phone', href: 'tel:+919686732800', icon: 'phone' },
];

export const STATS = [
  { label: 'CGPA', value: 7.14, suffix: '', decimals: 2 },
  { label: 'Projects Built', value: 3, suffix: '+' },
  { label: 'Technologies', value: 26, suffix: '+' },
  { label: 'Years Learning', value: 4, suffix: '+' },
  { label: 'Certifications', value: 3, suffix: '' },
];

export const SKILLS = [
  {
    category: 'Languages',
    items: [
      { name: 'Java', level: 88 },
      { name: 'Python', level: 92 },
      { name: 'JavaScript', level: 90 },
      { name: 'C', level: 82 },
      { name: 'C++', level: 80 },
      { name: 'PHP', level: 70 },
    ],
  },
  {
    category: 'Frontend',
    items: [
      { name: 'React', level: 94 },
      { name: 'HTML', level: 95 },
      { name: 'CSS', level: 90 },
      { name: 'Tailwind', level: 92 },
      { name: 'Flutter', level: 65 },
    ],
  },
  {
    category: 'Backend',
    items: [
      { name: 'FastAPI', level: 86 },
      { name: 'Node', level: 82 },
    ],
  },
  {
    category: 'Databases',
    items: [
      { name: 'MongoDB', level: 85 },
      { name: 'MySQL', level: 88 },
      { name: 'SQL', level: 86 },
    ],
  },
  {
    category: 'Tools',
    items: [
      { name: 'Git', level: 90 },
      { name: 'VS Code', level: 95 },
      { name: 'Three.js', level: 78 },
      { name: 'AutoCAD', level: 80 },
      { name: 'DXF', level: 75 },
    ],
  },
  {
    category: 'AI / ML',
    items: [
      { name: 'Machine Learning', level: 88 },
      { name: 'Generative AI', level: 84 },
      { name: 'Data Mining', level: 78 },
      { name: 'Quantum Computing', level: 60 },
      { name: 'Affective Computing', level: 55 },
    ],
  },
];

export const PROJECTS = [
  {
    id: 'ai-floor-planner',
    title: 'AI Floor Planner',
    subtitle: 'Featured Project · Aug – Nov 2026',
    description:
      'A full-stack app that turns a room list and plot size into a buildable residential floor plan, using a transformer trained on 17,000 real plans and checks against NBC 2016 minimum room sizes.',
    longDescription:
      'You choose the rooms and a plot size, and the app returns a complete plan with walls, doors and windows. A PyTorch transformer (463k parameters) trained on 17,000 real residential plans proposes where the rooms go, then a rule-based solver and a simulated-annealing planner refine that into a layout checked against NBC 2016 minimum room sizes. 223 of 228 tested room combinations pass every check. Plans can be edited by hand with undo/redo, viewed as a furnished 3D model in Three.js, exported as DXF for AutoCAD, and priced with a cost estimate. The React client talks to a Node.js and Express API that handles JWT accounts and saved plans in MongoDB, while a FastAPI service generates the plans.',
    tags: ['Python', 'PyTorch', 'FastAPI', 'React', 'Node.js', 'Express', 'MongoDB', 'Three.js'],
    github: 'https://github.com/mohdalii/AI_Floor_Planner',
    demo: '',
    featured: true,
  },
  {
    id: 'floor-plan-generator-autocad',
    title: 'Automated 2D & 3D Floor Plan Generator with AutoCAD Integration',
    subtitle: 'Team of four · Feb – Nov 2026',
    description:
      'A full-stack AI platform that generates optimized 2D residential floor plans, turns them into real-time 3D, and syncs drawings with AutoCAD through a C# .NET plugin.',
    longDescription:
      'Built in a four-member team, this platform generates optimized 2D residential floor plans from user-defined constraints using a custom room allocation and adjacency algorithm. The 2D layouts are converted into real-time 3D floor plans with Three.js, and a C# .NET AutoCAD plugin keeps CAD drawings in sync with the web app through DXF processing. XGBoost and Linear Regression models estimate construction costs from layout characteristics, built-up area and structural parameters.',
    tags: ['Python', 'React', 'FastAPI', 'C# .NET', 'Three.js', 'XGBoost'],
    github: '',
    demo: '',
    featured: false,
  },
  {
    id: 'student-management-system',
    title: 'Student Management System',
    subtitle: 'Admin & student portals · Jul – Aug 2026',
    description:
      'A role-based web app with separate admin and student portals covering student records, courses, attendance, fees and results, with PDF/CSV report export.',
    longDescription:
      'A role-based web application with separate Admin and Student portals, session-based authentication, bcrypt password hashing, and an admin approval workflow for new student registrations. It includes modules for student records, courses, attendance, fees and results, with PDF and CSV report export, on a MySQL schema of 8 related tables with foreign keys and indexes.',
    tags: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript', 'Dompdf'],
    github: 'https://github.com/mohdalii/student_management',
    demo: '',
    featured: false,
  },
  {
    id: 'personal-portfolio',
    title: 'Personal Portfolio Website',
    subtitle: 'This site',
    description:
      'This portfolio itself — a React + TypeScript site with Framer Motion animations, a command palette, custom cursor and scroll effects, and a fully themeable design system, deployed on Vercel.',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Vite'],
    github: 'https://github.com/mohdalii/aliportfolio',
    demo: 'https://mohdali.vercel.app/',
    featured: false,
  },
];

export const TIMELINE = [
  {
    year: '2022',
    title: 'First Full Stack Projects',
    type: 'projects',
    description: 'Shipped React + Node applications and started exploring machine learning on the side.',
  },
  {
    year: 'Sep 2023',
    title: 'Started Computer Science Engineering',
    type: 'education',
    description: 'Began undergraduate studies in Computer Science & Engineering. Fell in love with algorithms and systems.',
  },
  {
    year: '2025',
    title: 'AI Engineer & Open Source Contributor',
    type: 'journey',
    description: 'Continuing to build at the intersection of AI, web, and design systems.',
  },
  {
    year: 'Feb 2026',
    title: '2D & 3D Floor Plan Generator with AutoCAD',
    type: 'projects',
    description: 'Started a four-member team project: 2D plan generation, a Three.js 3D view, and a C# .NET AutoCAD plugin.',
  },
  {
    year: 'Apr 2026',
    title: 'Infosys Springboard & NPTEL Certifications',
    type: 'certifications',
    description: 'Completed Introduction to Cloud Computing (Infosys Springboard) and Data Mining (NPTEL, IIT Kharagpur).',
  },
  {
    year: 'Jul 2026',
    title: 'Student Management System',
    type: 'projects',
    description: 'Built a PHP and MySQL web app with separate admin and student portals and PDF/CSV reports.',
  },
  {
    year: 'Aug 2026',
    title: 'AI Floor Planner',
    type: 'projects',
    description: 'Started the AI Floor Planner, training a transformer on 17,000 real plans to generate buildable layouts.',
  },
];

export const CERTIFICATIONS = [
  {
    title: 'Introduction to Cloud Computing',
    issuer: 'Infosys Springboard · Apr 2026',
    description: 'Online course on the foundations of cloud computing.',
    icon: 'cloud',
  },
  {
    title: 'Data Mining',
    issuer: 'NPTEL, IIT Kharagpur · Jan – Mar 2026',
    description: 'NPTEL certification course in data mining.',
    icon: 'brain',
  },
  {
    title: 'Data-Driven Product Backends',
    issuer: 'Workshop, MITE · May 2025',
    description: 'Workshop on developing data-driven product backends with Java, Spring Boot and SQL.',
    icon: 'server',
  },
];

export const EXPERIENCE = [
  {
    role: 'AI Engineer (Team of Four)',
    org: 'Automated 2D & 3D Floor Plan Generator',
    period: 'Feb 2026 — Nov 2026',
    description: 'Worked in a four-member team on 2D plan generation, real-time 3D views in Three.js, a C# .NET AutoCAD plugin with DXF sync, and construction cost models.',
  },
  {
    role: 'Full Stack Developer',
    org: 'Independent Projects',
    period: '2022 — Present',
    description: 'Built and shipped React, FastAPI, and Node applications with a focus on UX and performance.',
  },
  {
    role: 'Machine Learning Researcher',
    org: 'Self-directed',
    period: '2023 — Present',
    description: 'Explored computer vision, deep learning, and generative models applied to real-world problems.',
  },
];

export const SOFT_SKILLS = [
  'Problem Solving',
  'Collaboration',
  'Communication',
  'Adaptability',
  'Critical Thinking',
  'Ownership',
];

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Timeline', href: '#timeline' },
  { label: 'Contact', href: '#contact' },
];
