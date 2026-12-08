// ============================================================================
//  EDIT THIS FILE to personalise the whole website.
//  Anything marked  ✏️  is a placeholder that you should replace.
//  Projects come automatically from GitHub — you only pick which ones to feature.
// ============================================================================

export const profile = {
  name: 'Ashray Chauhan',
  firstName: 'Ashray',
  title: 'Full-Stack Developer',
  roles: ['MERN Full-Stack Developer', 'React Developer', 'Node.js & Express APIs', 'Freelance Web Developer'],
  tagline: 'I build fast, friendly web apps — from pixel-perfect interfaces to the APIs and databases behind them.',
  location: 'Nagpur, India',
  availability: 'Open to internships, full-time roles & freelance work',

  email: 'ashraychauhan333@gmail.com',
  phone: '+91 70702 06047',

  socials: {
    github: 'https://github.com/iamashraychauhan',
    linkedin: '', // add your LinkedIn URL here to show it
    instagram: '', // ✏️ leave '' to hide
    twitter: '', // ✏️ leave '' to hide
  },

  // Put your resume PDF in client/public/ (e.g. client/public/resume.pdf) and set the path here
  resumeUrl: '/Ashray_Chauhan_Resume.pdf',

  // Optional photo: put it in client/public/ (e.g. me.jpg). Empty = your GitHub avatar is used.
  photo: '/me.png',
};

// About page ✏️
export const about = {
  intro:
    "Hi! I'm Ashray, a MERN full-stack developer who builds and ships complete web products: React frontends, Node.js/Express REST APIs, MongoDB data models, JWT auth and admin dashboards.",
  paragraphs: [
    'I hold an M.Tech in Computer Science Engineering (IT) from VIT Bhopal. I started professionally as a Junior Frontend Developer intern at Mayfair AI, a UK AI company, building responsive React interfaces in an Agile remote team.',
    'Since 2025 I have been freelancing for small-business clients, currently a real estate website for Riddhi Builders and a clinic website for Dr Sshruti Advanced Multispeciality Dental Studio. I also write Lua scripts for Soulcity by EchoRP, a 59.7K+ member GTA V roleplay community run in collaboration with S8UL.',
    'My three live apps (URBANDRIFT, PawMart and Inkwell) have 40+ REST endpoints between them. I speak English (professional), Hindi (native) and Marathi (professional), and I am open to full-time, remote and freelance roles.',
  ],
  funFacts: [
    { emoji: '🛒', text: '3 live full-stack apps' },
    { emoji: '🔌', text: '40+ REST endpoints shipped' },
    { emoji: '🎮', text: 'Scripts for a 59.7K+ member GTA V RP community' },
    { emoji: '🏆', text: 'TopCoder Open 2020, Round 2' },
  ],
};

// What you offer (Home page)
export const services = [
  { icon: '🎨', title: 'Frontend Development', text: 'Responsive, accessible React interfaces with smooth interactions and clean component design.', color: 'pink' },
  { icon: '⚙️', title: 'Backend & APIs', text: 'REST APIs with Node.js/Express and Django, authentication, and well-structured databases.', color: 'purple' },
  { icon: '🛒', title: 'Full-Stack Apps', text: 'End-to-end products — e-commerce stores, blogs, dashboards — taken from idea to live URL.', color: 'teal' },
  { icon: '🚀', title: 'Deployment', text: 'Shipping to Netlify (incl. serverless functions) and Render with MongoDB Atlas and Git-based workflows.', color: 'yellow' },
];

// Skills page — level is 0–100 ✏️
export const skillGroups = [
  {
    title: 'Frontend',
    color: 'pink',
    skills: [
      { name: 'React', level: 85 },
      { name: 'JavaScript (ES6+)', level: 85 },
      { name: 'HTML5', level: 90 },
      { name: 'CSS3 / Responsive design', level: 85 },
      { name: 'Vite', level: 75 },
      { name: 'React Router & Context API', level: 80 },
    ],
  },
  {
    title: 'Backend',
    color: 'purple',
    skills: [
      { name: 'Node.js', level: 80 },
      { name: 'Express.js', level: 80 },
      { name: 'Python', level: 75 },
      { name: 'Lua (FiveM)', level: 75 },
      { name: 'Django / DRF', level: 70 },
      { name: 'REST APIs & JWT auth', level: 80 },
      { name: 'RBAC & bcrypt', level: 75 },
    ],
  },
  {
    title: 'Databases',
    color: 'teal',
    skills: [
      { name: 'MongoDB / Mongoose', level: 80 },
      { name: 'PostgreSQL', level: 65 },
      { name: 'SQL', level: 70 },
      { name: 'MongoDB Atlas', level: 75 },
    ],
  },
  {
    title: 'Tools & Deployment',
    color: 'yellow',
    skills: [
      { name: 'Git & GitHub', level: 85 },
      { name: 'VS Code', level: 90 },
      { name: 'Netlify & Serverless Functions', level: 80 },
      { name: 'Render', level: 75 },
      { name: 'Docker (basics)', level: 50 },
      { name: 'Postman', level: 80 },
      { name: 'Linux / CLI', level: 70 },
    ],
  },
];

// Scrolling tech strip on the Home page
export const techStrip = ['React', 'JavaScript', 'Node.js', 'Express', 'MongoDB', 'Python', 'Django', 'PostgreSQL', 'HTML', 'CSS', 'Git', 'Netlify', 'Render', 'REST APIs', 'Lua'];

// Resume page (newest first)
export const experience = [
  {
    role: 'Freelance Full-Stack Developer',
    org: 'Self-employed (Remote) · Clients: Riddhi Builders, Dr Sshruti Dental Studio',
    period: '2025 — Present',
    points: [
      'Own client projects end to end: requirements, design, build, deployment and maintenance.',
      'Building a full-stack real estate website for Riddhi Builders showcasing projects and properties under their brand.',
      'Building a mobile-first clinic website for Dr Sshruti Advanced Multispeciality Dental Studio, Chandrapur.',
    ],
  },
  {
    role: 'Lua Developer',
    org: 'Soulcity by EchoRP — GTA V / FiveM Roleplay · 59.7K+ member community, in collaboration with S8UL',
    period: 'Jan 2026 — Present',
    points: [
      'Develop and maintain Lua client/server scripts for in-game systems used daily by a large live player base.',
      'Fix bugs, glitches and script errors reported by players; optimise client/server sync to cut crashes, desync and lag.',
      'Test changes on a staging server and coordinate releases with the dev team.',
    ],
  },
  {
    role: 'Junior Frontend Developer (Intern)',
    org: 'Mayfair AI — London, UK (Remote) · mayfairai.co.uk',
    period: 'Apr 2024 — Sep 2024',
    points: [
      'Built reusable, responsive React UI components and pages across desktop, tablet and mobile.',
      'Integrated REST APIs with loading states and error handling; fixed UI and layout bugs.',
      'Worked in an Agile remote team using Git/GitHub pull requests and code reviews.',
    ],
  },
];

export const education = [
  {
    degree: 'M.Tech in Computer Science Engineering (Information Technology)',
    school: 'Vellore Institute of Technology (VIT), Bhopal',
    period: '2019 — 2023',
    note: 'CGPA: 8.2 / 10 · Qualified for Round 2, TopCoder Open 2020',
  },
];

export const certifications = [
  // { name: 'Certificate name', issuer: 'Issuer', year: '2025', url: '' },
];

// Projects to pin at the top of the Projects page and show on the Home page.
// Use the exact GitHub repository name. Everything else is fetched from GitHub.
export const featured = [
  {
    repo: 'urbandrift-ecommerce-website',
    title: 'URBANDRIFT — Fashion E-commerce',
    blurb: 'Full-stack fashion store with mega-menu, filters, cart, checkout, wishlist, reviews and an admin dashboard. 14 pages, 22 REST endpoints.',
    stack: ['React', 'Express', 'MongoDB', 'JWT', 'Docker'],
    live: 'https://urbanfit-eccomerce-website.netlify.app/',
    color: 'pink',
  },
  {
    repo: 'pawmart-pet-store',
    title: 'PawMart — Pet Supplies Store',
    blurb: 'Animated pet store with shop-by-pet, search and filters, JWT auth, checkout and admin dashboard. Express API on Netlify Functions.',
    stack: ['React', 'Express', 'MongoDB Atlas', 'Netlify Functions'],
    live: 'https://pawmart-pet-store.netlify.app/',
    color: 'teal',
  },
  {
    repo: 'inkwell-blog',
    title: 'Inkwell — Blog Platform (In Progress)',
    blurb: 'Publishing platform with auth, posts, comments, keyword search and role-based access control.',
    stack: ['Django', 'DRF', 'PostgreSQL', 'React'],
    live: 'https://inkwell-blog78.netlify.app',
    color: 'purple',
  },
];

// Repositories to hide from the Projects page (exact names)
export const hiddenRepos = ['iamashraychauhan', 'my-portfolio'];
