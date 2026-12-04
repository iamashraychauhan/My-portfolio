// ============================================================================
//  EDIT THIS FILE to personalise the whole website.
//  Anything marked  ✏️  is a placeholder that you should replace.
//  Projects come automatically from GitHub — you only pick which ones to feature.
// ============================================================================

export const profile = {
  name: 'Ashray Chauhan',
  firstName: 'Ashray',
  title: 'Full-Stack Developer',
  roles: ['Full-Stack Developer', 'React Developer', 'Node.js & Python Builder', 'Problem Solver'],
  tagline: 'I build fast, friendly web apps — from pixel-perfect interfaces to the APIs and databases behind them.',
  location: 'India', // ✏️ e.g. 'Nagpur, India'
  availability: 'Open to internships, full-time roles & freelance work',

  email: 'your.email@example.com', // ✏️
  phone: '+91 00000 00000', // ✏️ leave '' to hide

  socials: {
    github: 'https://github.com/iamashraychauhan',
    linkedin: 'https://www.linkedin.com/in/your-profile', // ✏️
    instagram: '', // ✏️ leave '' to hide
    twitter: '', // ✏️ leave '' to hide
  },

  // Put your resume PDF in client/public/ (e.g. client/public/resume.pdf) and set the path here
  resumeUrl: '', // ✏️ e.g. '/resume.pdf'

  // Optional photo: put it in client/public/ (e.g. me.jpg). Empty = your GitHub avatar is used.
  photo: '',
};

// About page ✏️
export const about = {
  intro:
    "Hi! I'm Ashray, a full-stack developer who loves turning ideas into real, working products. I enjoy the whole journey — sketching the interface, designing the database, writing the API and shipping it live.",
  paragraphs: [
    'I work mostly with React on the frontend and Node.js/Express or Python/Django on the backend, with MongoDB or PostgreSQL for data. I care about clean code, fast pages and interfaces that feel good to use.',
    "Outside of code I like learning new tools, exploring design, and building small side projects just to see if I can. I'm currently looking for opportunities where I can learn from a great team and ship things people use.",
  ],
  funFacts: [
    { emoji: '☕', text: 'Runs on chai and curiosity' },
    { emoji: '🚀', text: 'Deploys side projects for fun' },
    { emoji: '🎨', text: 'Thinks design matters as much as code' },
    { emoji: '📚', text: 'Always learning something new' },
  ],
};

// What you offer (Home page)
export const services = [
  { icon: '🎨', title: 'Frontend Development', text: 'Responsive, accessible React interfaces with smooth interactions and clean component design.', color: 'pink' },
  { icon: '⚙️', title: 'Backend & APIs', text: 'REST APIs with Node.js/Express and Django, authentication, and well-structured databases.', color: 'purple' },
  { icon: '🛒', title: 'Full-Stack Apps', text: 'End-to-end products — e-commerce stores, blogs, dashboards — taken from idea to live URL.', color: 'teal' },
  { icon: '🚀', title: 'Deployment', text: 'Shipping to Vercel and Render with MongoDB Atlas, environment config and Git-based workflows.', color: 'yellow' },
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
    ],
  },
  {
    title: 'Backend',
    color: 'purple',
    skills: [
      { name: 'Node.js', level: 80 },
      { name: 'Express.js', level: 80 },
      { name: 'Python', level: 75 },
      { name: 'Django / DRF', level: 70 },
      { name: 'REST APIs & JWT auth', level: 80 },
    ],
  },
  {
    title: 'Databases',
    color: 'teal',
    skills: [
      { name: 'MongoDB / Mongoose', level: 80 },
      { name: 'PostgreSQL', level: 65 },
      { name: 'MongoDB Atlas', level: 75 },
    ],
  },
  {
    title: 'Tools & Deployment',
    color: 'yellow',
    skills: [
      { name: 'Git & GitHub', level: 85 },
      { name: 'VS Code', level: 90 },
      { name: 'Vercel', level: 75 },
      { name: 'Render', level: 75 },
      { name: 'Docker (basics)', level: 50 },
    ],
  },
];

// Scrolling tech strip on the Home page
export const techStrip = ['React', 'JavaScript', 'Node.js', 'Express', 'MongoDB', 'Python', 'Django', 'PostgreSQL', 'HTML', 'CSS', 'Git', 'Vercel', 'Render', 'REST APIs'];

// Resume page ✏️ (newest first)
export const experience = [
  {
    role: 'Full-Stack Developer (Projects)',
    org: 'Self-driven / Freelance',
    period: '2025 — Present',
    points: [
      'Built URBANDRIFT, a full-stack fashion e-commerce store with React, Express and MongoDB (cart, checkout, admin panel).',
      'Built Inkwell, a blog platform with Django REST Framework, PostgreSQL and React.',
      'Deployed apps to Vercel and Render with MongoDB Atlas.',
    ],
  },
  {
    role: 'Your next role ✏️',
    org: 'Company name',
    period: 'Year — Year',
    points: ['What you worked on', 'What you achieved (numbers help!)'],
  },
];

export const education = [
  {
    degree: 'Your degree ✏️ (e.g. B.Tech in Computer Science)',
    school: 'College / University name',
    period: '20XX — 20XX',
    note: 'CGPA / highlights',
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
    blurb: 'Full-stack fashion store with mega-menu, filters, cart, checkout, wishlist, reviews and an admin dashboard.',
    stack: ['React', 'Express', 'MongoDB', 'JWT'],
    live: '', // ✏️ paste your live Vercel/Render link
    color: 'pink',
  },
  // Add more like this:
  // { repo: 'inkwell-blog', title: 'Inkwell — Blog Platform', blurb: '...', stack: ['Django', 'DRF', 'PostgreSQL', 'React'], live: '', color: 'purple' },
];

// Repositories to hide from the Projects page (exact names)
export const hiddenRepos = ['iamashraychauhan'];
