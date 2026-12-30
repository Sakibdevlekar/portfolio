export const SECTION_IDS = {
  hero:        'hero',
  about:       'about',
  skills:      'skills',
  experience:  'experience',
  projects:    'projects',
  bluebashWork: 'bluebash-work',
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
  'Forward Deployed Engineer',
  'Integrations & Backend',
  'Node.js Developer',
  'API Architect',
  'Database Optimization',
] as const

/** Stat cards shown in About section */
export const ABOUT_STATS = [
  { value: '3+',    label: 'Years Experience'    },
  { value: '5+',    label: 'Projects Delivered'  },
  { value: '60%',   label: 'Latency Reduction' },
] as const
