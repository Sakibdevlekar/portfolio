/**
 * portfolio.data.ts
 * ─────────────────────────────────────────────────────────────────
 * Single source of truth for all portfolio content.
 * Rules:
 *   - Only verified facts from LinkedIn, GitHub, and memory context
 *   - TODO placeholders where data is unconfirmed
 *   - No fabricated metrics, no invented testimonials
 * ─────────────────────────────────────────────────────────────────
 */

// ── IDENTITY ──────────────────────────────────────────────────────

export const identity = {
  name: 'Sakib Devlekar',
  handle: 'Sakibdevlekar',
  title: 'Backend Engineer',
  subtitle: 'Designing and building scalable, reliable backend systems.',
  tagline: 'Node.js · Express.js · SQL/NoSQL · System Design',
  location: 'Kolhapur, Maharashtra, India',
  timezone: 'IST (UTC+5:30)',
  available: true,  // flip to false when not open to roles

  bio: `Backend Engineer with 3+ years designing and building scalable, reliable backend systems using Node.js, Express.js, and SQL/NoSQL databases. Experienced in system design, API architecture, and writing clean, maintainable code with unit and integration test coverage using Jest and Supertest. I have owned a reseller SaaS platform end to end, from architecture through production, and cut API response times by ~60% through database optimization. Comfortable collaborating closely with frontend engineers and stakeholders to ship features end to end.`,

  links: {
    github: 'https://github.com/Sakibdevlekar',
    linkedin: 'https://www.linkedin.com/in/sakib-devlekar/',
    portfolio: 'https://sakibdevlekar.github.io/portfolio/',
    email: 'sakibdevlekar96@gmail.com',
  },
} as const


// ── EXPERIENCE ────────────────────────────────────────────────────

export type Experience = {
  company: string
  role: string
  type: 'full-time' | 'contract' | 'internship'
  startDate: string
  endDate: string | 'Present'
  location: string
  highlights: string[]
  tags: string[]
  logo?: string  // path to /public/logos/
}

export const experience: Experience[] = [
  {
    company: 'Bluebash',
    role: 'Associate Software Developer',
    type: 'full-time',
    startDate: 'Sep 2024',
    endDate: 'Present',
    location: 'Mohali, India (On-site)',
    highlights: [
      'Delivered and maintained production-grade backend systems supporting customer onboarding, subscriptions, automation, and platform scalability.',
      'Leading integrations for Kickcall.ai, connecting GHL, Kargon, Zapier, and Freshworks workflow automation (n8n in development).',
      'Built and launched a reseller platform that onboarded the first paid reseller and enabled a new B2B revenue stream.',
      'Engineered large-scale proxy monitoring and automation systems across global locations, improving reliability and reducing downtime.',
      'Designed subscription, coupon, billing, and bulk management workflows that improved operational efficiency and support processes.',
      'Built KPI and revenue dashboards using MongoDB aggregation pipelines, enabling visibility into MRR, LTV, and subscription growth.',
      'Resolved critical production incidents involving legacy systems, third-party dependencies, and infrastructure issues with minimal customer impact.',
      'Improved production stability through debugging, performance optimization, backend validation, and edge-case handling.',
    ],
    tags: ['Node.js', 'Express.js', 'MongoDB', 'AWS', 'System Architecture', 'SaaS / Billing'],
  },
  {
    company: 'Techlapse Pvt. Ltd.',
    role: 'Software Engineer',
    type: 'full-time',
    startDate: 'Apr 2023',
    endDate: 'Aug 2024',
    location: 'Pune, India',
    highlights: [
      'Built and maintained RESTful APIs using Node.js and Express.js powering customer-facing applications, internal workflows, and system integrations.',
      'Developed real-time communication features using Socket.io, enabling live notifications and interactive application experiences.',
      'Implemented JWT-based authentication and role-based access control (RBAC) systems to improve application security and user access management.',
      'Optimized MongoDB and MySQL queries through indexing, aggregation pipelines, and backend performance improvements, reducing API response latency.',
      'Delivered full-stack production features across backend APIs, React.js frontend components, and database schema updates.',
      'Identified and resolved backend bottlenecks, memory leaks, and application stability issues through debugging and performance optimization.',
    ],
    tags: ['Node.js', 'Express.js', 'MongoDB', 'MySQL', 'PostgreSQL', 'Socket.io', 'JWT / RBAC', 'React.js'],
  },
  {
    company: 'Relevel by Unacademy',
    role: 'Back End Developer',
    type: 'internship',
    startDate: 'Apr 2022',
    endDate: 'Feb 2023',
    location: 'Remote',
    highlights: [
      'Built foundational backend development skills using JavaScript and Node.js.',
      'Developed backend services and RESTful APIs using Express.js.',
      'Worked with MongoDB and MySQL for database operations, schema design, and data management.',
      'Implemented CRUD operations, input validations, and backend error-handling workflows.',
      'Gained hands-on exposure to API testing, request handling, asynchronous workflows, and backend application architecture.',
    ],
    tags: ['JavaScript', 'Node.js', 'Express.js', 'MongoDB', 'MySQL', 'REST APIs', 'API Testing'],
  }
]


// ── EDUCATION ─────────────────────────────────────────────────────

export const education = [
  {
    institution: 'Shivaji University',
    degree: 'Diploma in Electronics and Telecommunication Engineering',
    field: 'Electronics and Telecommunication Engineering',
    startYear: 2017,
    endYear: 2019,
  },
  {
    institution: 'Rajashree chatrapati shahu maharaj high school',
    degree: 'High School',
    field: 'General Studies',
    endYear: 2016,
  }
] as const


// ── SKILLS ────────────────────────────────────────────────────────

export type SkillLevel = 'production' | 'proficient' | 'familiar'

export type Skill = {
  name: string
  level: SkillLevel
  icon?: string  // devicon class or custom SVG path
}

export type SkillCategory = {
  id: string
  label: string
  skills: Skill[]
}

export const skills: SkillCategory[] = [
  {
    id: 'backend',
    label: 'Backend & Frameworks',
    skills: [
      { name: 'Node.js', level: 'production' },
      { name: 'Express.js', level: 'production' },
      { name: 'NestJS', level: 'proficient' },
      { name: 'Socket.io', level: 'production' },
      { name: 'BullMQ', level: 'proficient' },
    ],
  },
  {
    id: 'databases',
    label: 'Databases & Caching',
    skills: [
      { name: 'MongoDB', level: 'production' },
      { name: 'PostgreSQL', level: 'proficient' },
      { name: 'MySQL', level: 'production' },
      { name: 'ClickHouse', level: 'familiar' },
      { name: 'Redis', level: 'proficient' },
    ],
  },
  {
    id: 'languages-frontend',
    label: 'Languages & Frontend',
    skills: [
      { name: 'JavaScript', level: 'production' },
      { name: 'TypeScript', level: 'proficient' },
      { name: 'HTML5', level: 'production' },
      { name: 'CSS3', level: 'production' },
      { name: 'React', level: 'proficient' },
      { name: 'TailwindCSS', level: 'proficient' },
    ],
  },
  {
    id: 'cloud-infrastructure',
    label: 'Cloud & Infrastructure',
    skills: [
      { name: 'AWS', level: 'production' },
      { name: 'DigitalOcean', level: 'proficient' },
      { name: 'Vercel', level: 'proficient' },
      { name: 'Nginx', level: 'proficient' },
      { name: 'PM2', level: 'production' },
      { name: 'Linux', level: 'proficient' },
      { name: 'Cloudinary', level: 'proficient' },
    ],
  },
  {
    id: 'payments',
    label: 'Payments & Integrations',
    skills: [
      { name: 'Stripe', level: 'production' },
      { name: 'Razorpay', level: 'production' },
    ],
  },
  {
    id: 'testing-tools',
    label: 'Testing & Tools',
    skills: [
      { name: 'Docker', level: 'proficient' },
      { name: 'GitHub Actions', level: 'proficient' },
      { name: 'Git', level: 'production' },
      { name: 'Postman', level: 'production' },
      { name: 'Jest', level: 'production' },
      { name: 'Swagger', level: 'proficient' },
    ],
  },
  {
    id: 'ai-coding',
    label: 'AI Coding Tools',
    skills: [
      { name: 'Claude', level: 'production' },
      { name: 'Cursor', level: 'production' },
      { name: 'Google Antigravity', level: 'production' },
      { name: 'Lovable', level: 'proficient' },
    ],
  },
]


// ── PROJECTS ──────────────────────────────────────────────────────

export type Project = {
  id: string
  name: string
  tagline: string
  description: string
  type: 'product' | 'open-source' | 'case-study' | 'automation'
  status: 'production' | 'active' | 'archived'
  tech: string[]
  github?: string
  demo?: string
  featured: boolean
  highlights?: string[]  // key metrics/outcomes
}

export const projects: Project[] = [
  {
    id: 'imagnify',
    name: 'Imagnify',
    tagline: 'AI-powered image processing SaaS',
    description: `Designed and shipped a full-stack AI-powered image processing SaaS solo, using a React/Next.js front end, Node.js-style API routes, and a MongoDB backend. It covers restoration, recoloring, background removal, and enhancement. Integrated Stripe payments, Clerk authentication, and Cloudinary AI processing into a complete, deployed production workflow.`,
    type: 'product',
    status: 'production',
    tech: ['Next.js', 'React', 'MongoDB', 'Stripe', 'Clerk', 'Cloudinary AI', 'Tailwind CSS'],
    featured: true,
    highlights: [
      'Full-stack AI SaaS shipped solo',
      'Stripe & Clerk integration',
      'Cloudinary AI image processing',
    ],
  },
  {
    id: 'mcp-integration-gateway',
    name: 'MCP Integration Gateway',
    tagline: 'The Ultimate AI Agent Toolbox',
    description: `A Unified API Gateway that connects AI agents to thousands of APIs in seconds. It acts as an Agent-to-Tool bridge with programmable security policies, rate limiting, and cost tracking. Integrated seamlessly with leading voice AI platforms like LiveKit, Pipecat, Bland AI, Vapi, and Vocode.`,
    type: 'product',
    status: 'active',
    tech: ['Node.js', 'MCP Protocol', 'MongoDB', 'Redis'],
    featured: true,
    highlights: [
      'Programmable Security Policies',
      'Unified Agent-to-Tool Bridge',
      'Integrations with Voice AI Platforms'
    ],
  },
]

export const bluebashWork: Project[] = [
  {
    id: 'reseller-saas-platform',
    name: 'Mountproxies (Reseller SaaS & Proxy Infrastructure)',
    tagline: 'Client project',
    description: 'Backend engineer on Bluebash\'s Mountproxies platform, a production SaaS system for premium and reseller customers. Progressed from feature contributor to backend feature owner, leading end-to-end delivery across architecture, implementation, deployment, and production optimization.\n\nScale: Infrastructure managing 1,500+ distributed proxy endpoints.',
    type: 'product',
    status: 'production',
    tech: ['Node.js', 'Express.js', 'MongoDB', 'AWS', 'REST APIs', 'System Design'],
    featured: true,
    highlights: [
      'Built and launched a reseller platform that onboarded the first paid reseller, enabling a new B2B revenue stream',
      'Engineered large-scale proxy monitoring and automation across global locations, improving reliability and reducing downtime',
      'Resolved a MongoDB aggregation pipeline bottleneck causing query latency in dashboard and subscription operations, through redesigned indexing and pipeline restructuring',
      'Built KPI and revenue dashboards (MRR, LTV, subscription growth) using MongoDB aggregation pipelines'
    ],
    demo: 'https://mountproxies.com/',
  },
  {
    id: 'kickcall-ai',
    name: 'Kickcall.ai',
    tagline: 'In-house product',
    description: 'Worked on Bluebash\'s Kickcall integrations team, building integrations for GHL, Kargon, Zapier, and Freshworks (n8n in development) so users can trigger automated workflows from Kickcall streams. Played a key role across the full cycle, from research to deployment, for each marketplace integration.',
    type: 'product',
    status: 'active',
    tech: ['Node.js', 'Express.js', '3rd Party Integrations'],
    featured: true,
    demo: 'https://www.kickcall.ai/',
  },
]

// ── OPEN SOURCE ───────────────────────────────────────────────────

export type OpenSourceItem = {
  type: 'bug-report' | 'project'
  repo: string
  title: string
  url: string
  description: string
}

export const openSource: OpenSourceItem[] = [
  {
    type: 'project',
    repo: 'nil2022/CRM_App',
    title: 'Nil CRM App',
    url: 'https://github.com/nil2022/CRM_App',
    description: 'Contributed to the development of the Nil CRM App repository.',
  },
  {
    type: 'bug-report',
    repo: 'socketio/socket.io',
    title: 'Socket.io Issue #5511',
    url: 'https://github.com/socketio/socket.io/issues/5511#issuecomment-4727676787',
    description: 'Helped analyze and troubleshoot a core issue related to Socket.io connections.',
  }
]


// ── CERTIFICATIONS ────────────────────────────────────────────────

export const certifications: Array<{
  name: string
  issuer: string
  date: string
  url?: string
}> = [
    {
      name: 'MongoDB Schema Design Optimization',
      issuer: 'MongoDB',
      date: ''
    },
    {
      name: 'Backend NodeJS Development',
      issuer: 'udemy',
      date: ''
    },
    {
      name: 'ReactJs Development',
      issuer: 'Scaler',
      date: ''
    },
    {
      name: 'Postman API Fundamentals Student Expert',
      issuer: 'Postman',
      date: ''
    }
  ]


// ── META / SEO ────────────────────────────────────────────────────

export const seo = {
  siteName: 'Sakib Devlekar',
  siteUrl: 'https://sakibdevlekar.github.io/portfolio/',
  title: 'Sakib Devlekar | Backend Engineer',
  description: 'Backend Engineer with 3+ years designing and building scalable, reliable backend systems using Node.js, Express.js, and SQL/NoSQL databases.',
  keywords: [
    'Backend Engineer',
    'Node.js',
    'Express.js',
    'MongoDB',
    'System Design',
    'API Architecture',
  ],
  author: 'Sakib Devlekar',
  twitterHandle: 'TODO: add twitter handle',
}
