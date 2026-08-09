export const SECTION_IDS = {
  hero:        'hero',
  about:       'about',
  skills:      'skills',
  experience:  'experience',
  projects:    'projects',
  caseStudies: 'case-studies',
  contact:     'contact',
} as const

export const NAV_ITEMS = [
  { label: 'About',      href: `#${SECTION_IDS.about}` },
  { label: 'Skills',     href: `#${SECTION_IDS.skills}` },
  { label: 'Experience', href: `#${SECTION_IDS.experience}` },
  { label: 'Projects',   href: `#${SECTION_IDS.projects}` },
  { label: 'Contact',    href: `#${SECTION_IDS.contact}` },
] as const

/** Typewriter strings for Hero headline */
export const HERO_ROLES = [
  'Backend Engineer',
  'Node.js Developer',
  'API Architect',
  'Database Optimization',
  'System Design',
] as const

/** Stat cards shown in About section */
export const ABOUT_STATS = [
  { value: '3+',    label: 'Years Experience'    },
  { value: '8+',    label: 'Projects Delivered'  },
  { value: '60%',   label: 'Latency Reduction' },
  { value: '1.5k+', label: 'Distributed Proxies' },
] as const
