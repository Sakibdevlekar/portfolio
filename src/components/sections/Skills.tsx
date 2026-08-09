/**
 * Skills.tsx
 * ─────────────────────────────────────────────────────────────────
 * Tab interface cycling through skill categories.
 * Each skill shows a production/proficient/familiar level indicator
 * and a high-quality brand icon.
 * ─────────────────────────────────────────────────────────────────
 */

import { useState, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SectionWrapper }  from '../layout/SectionWrapper'
import { FadeIn }          from '../animations/FadeIn'
import { StaggerChildren } from '../animations/StaggerChildren'
import { skills }          from '../../data/portfolio.data'
import { SECTION_IDS }     from '../../lib/constants'
import { fadeUp } from '../../lib/motion'
import { cn }              from '../../lib/utils'
import type { SkillLevel } from '../../data/portfolio.data'

import { 
  SiNodedotjs, SiExpress, SiMongodb, SiMysql, SiRedis, SiPostgresql,
  SiClickhouse, SiJavascript, SiTypescript, SiJest, SiDocker,
  SiSocketdotio, SiLinux, SiNginx, SiDigitalocean, SiVercel, SiGithubactions,
  SiNestjs, SiHtml5, SiCss, SiReact, SiTailwindcss, SiCloudinary, SiStripe, SiRazorpay,
  SiGit, SiPostman, SiSwagger
} from 'react-icons/si'
import { FaAws } from 'react-icons/fa'
import { Code2 } from 'lucide-react'

// Icon Mapping with official colors
const getIconConfig = (name: string) => {
  const iconMap: Record<string, { Icon?: React.ElementType, color?: string, fallbackClass?: string, iconUrl?: string, invertInLightMode?: boolean }> = {
    'Node.js': { iconUrl: 'https://skillicons.dev/icons?i=nodejs' },
    'Express.js': { iconUrl: 'https://skillicons.dev/icons?i=express' },
    'NestJS': { iconUrl: 'https://skillicons.dev/icons?i=nestjs' },
    'Socket.io': { iconUrl: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/socketio/socketio-original.svg', customClass: 'dark:invert' },
    'BullMQ': { iconUrl: 'https://bullmq.io/images/favicon.ico' },
    'MongoDB': { iconUrl: 'https://skillicons.dev/icons?i=mongodb' },
    'PostgreSQL': { iconUrl: 'https://skillicons.dev/icons?i=postgres' },
    'MySQL': { iconUrl: 'https://skillicons.dev/icons?i=mysql' },
    'ClickHouse': { iconUrl: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/clickhouse/clickhouse-original.svg' },
    'Redis': { iconUrl: 'https://skillicons.dev/icons?i=redis' },
    'JavaScript': { iconUrl: 'https://skillicons.dev/icons?i=js' },
    'JavaScript (ES2022+)': { iconUrl: 'https://skillicons.dev/icons?i=js' },
    'TypeScript': { iconUrl: 'https://skillicons.dev/icons?i=ts' },
    'HTML5': { iconUrl: 'https://skillicons.dev/icons?i=html' },
    'CSS3': { iconUrl: 'https://skillicons.dev/icons?i=css' },
    'React': { iconUrl: 'https://skillicons.dev/icons?i=react' },
    'TailwindCSS': { iconUrl: 'https://skillicons.dev/icons?i=tailwind' },
    'AWS (EC2, S3)': { iconUrl: 'https://skillicons.dev/icons?i=aws' },
    'AWS': { iconUrl: 'https://skillicons.dev/icons?i=aws' },
    'DigitalOcean': { iconUrl: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/digitalocean/digitalocean-original.svg' },
    'Vercel': { iconUrl: 'https://skillicons.dev/icons?i=vercel' },
    'Nginx': { iconUrl: 'https://skillicons.dev/icons?i=nginx' },
    'PM2': { iconUrl: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/pm2/pm2-original.svg' },
    'Linux': { iconUrl: 'https://skillicons.dev/icons?i=linux' },
    'Cloudinary': { iconUrl: 'https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/cloudinary.svg', customClass: 'dark:invert text-blue-600' },
    'Stripe': { iconUrl: 'https://assets.stripeassets.com/fzn2n1nzq965/nu0iR4KqmkdJ52fgRts09/c3a10df318e7ffb1f516073daadea625/favicon.ico' },
    'Razorpay': { iconUrl: 'https://razorpay.com/favicon.ico' },
    'Docker': { iconUrl: 'https://skillicons.dev/icons?i=docker' },
    'GitHub Actions': { iconUrl: 'https://skillicons.dev/icons?i=githubactions' },
    'Git': { iconUrl: 'https://skillicons.dev/icons?i=git' },
    'Postman': { iconUrl: 'https://skillicons.dev/icons?i=postman' },
    'Jest': { iconUrl: 'https://skillicons.dev/icons?i=jest' },
    'Swagger': { iconUrl: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/swagger/swagger-original.svg' },
    'Claude': { iconUrl: 'https://raw.githubusercontent.com/lobehub/lobe-icons/refs/heads/master/packages/static-png/dark/claudecode-color.png' },
    'Cursor': { iconUrl: 'https://raw.githubusercontent.com/lobehub/lobe-icons/refs/heads/master/packages/static-png/dark/cursor.png', customClass: 'invert dark:invert-0' },
    'Google Antigravity': { iconUrl: 'https://antigravity.google/favicon.ico' },
    'Lovable': { iconUrl: 'https://lovable.dev/favicon.ico' },
  }
  return iconMap[name] || { Icon: Code2, fallbackClass: 'text-[var(--color-text-muted)]' }
}

// Level metadata
const LEVEL_META: Record<SkillLevel, { label: string; dots: number; color: string }> = {
  production: { label: 'Production',  dots: 3, color: 'bg-[var(--color-signal-500)]' },
  proficient: { label: 'Proficient',  dots: 2, color: 'bg-[var(--color-signal-500)] opacity-60' },
  familiar:   { label: 'Familiar',    dots: 1, color: 'bg-[var(--color-border-strong)]' },
}

function LevelDots({ level }: { level: SkillLevel }) {
  const { dots, color } = LEVEL_META[level]
  return (
    <span className="flex gap-[4px] items-center" aria-hidden="true">
      {[1, 2, 3].map((n) => (
        <span
          key={n}
          className={cn(
            'w-1.5 h-1.5 rounded-full transition-colors duration-200',
            n <= dots ? color : 'bg-[var(--color-border)]',
          )}
        />
      ))}
    </span>
  )
}

function SkillChip({
  name,
  level,
}: {
  name: string
  level: SkillLevel
}) {
  const config = getIconConfig(name)
  const Icon = config.Icon

  return (
    <motion.div
      variants={fadeUp}
      whileHover={{ y: -4 }}
      className={cn(
        'relative flex items-center gap-4',
        'px-5 py-4 rounded-2xl',
        'border border-[var(--color-border)] bg-[var(--color-surface)]/80 backdrop-blur-md',
        'hover:border-[var(--color-signal-500)]/40 hover:shadow-accent hover:bg-[var(--color-surface)]',
        'transition-all duration-300 group cursor-default overflow-hidden',
      )}
    >
      {/* Background Hover Glow */}
      <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-signal-500)]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      
      <div className="relative z-10 p-2 rounded-xl bg-[var(--color-bg)] border border-[var(--color-border)] group-hover:border-[var(--color-signal-500)]/30 transition-colors flex items-center justify-center">
        {config.iconUrl ? (
          <img 
            src={config.iconUrl} 
            alt={name} 
            className={cn(
              "w-6 h-6 transition-transform duration-300 group-hover:scale-110 object-contain rounded-[4px]",
              config.customClass
            )} 
          />
        ) : Icon ? (
          <Icon 
            className={cn("w-5 h-5 transition-transform duration-300 group-hover:scale-110", config.fallbackClass || 'text-[var(--color-text-muted)]')} 
            style={config.color ? { color: config.color } : {}}
          />
        ) : null}
      </div>
      
      <div className="relative z-10 flex flex-col flex-1 gap-1">
        <span className="text-sm font-bold text-[var(--color-text-heading)] group-hover:text-[var(--color-signal-600)] dark:group-hover:text-[var(--color-signal-400)] transition-colors">
          {name}
        </span>
        <LevelDots level={level} />
      </div>
    </motion.div>
  )
}

export function Skills() {
  const [activeTab, setActiveTab] = useState(0)
  const tabsRef = useRef<(HTMLButtonElement | null)[]>([])

  // Arrow-key navigation per ARIA Tabs pattern
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent, idx: number) => {
      if (e.key === 'ArrowRight') {
        const next = (idx + 1) % skills.length
        setActiveTab(next)
        tabsRef.current[next]?.focus()
      } else if (e.key === 'ArrowLeft') {
        const prev = (idx - 1 + skills.length) % skills.length
        setActiveTab(prev)
        tabsRef.current[prev]?.focus()
      } else if (e.key === 'Home') {
        setActiveTab(0)
        tabsRef.current[0]?.focus()
      } else if (e.key === 'End') {
        const last = skills.length - 1
        setActiveTab(last)
        tabsRef.current[last]?.focus()
      }
    },
    [],
  )

  const active = skills[activeTab]

  return (
    <SectionWrapper
      id={SECTION_IDS.skills}
      label="Tech Stack"
      className="bg-[var(--color-bg)]"
    >
      {/* Heading */}
      <FadeIn className="mb-12">
        <h2 className={cn(
          'font-display font-extrabold text-[var(--color-text-heading)]',
          'text-[clamp(2rem,4vw,3.5rem)]',
          'tracking-tighter leading-tight',
        )}>
          Engineering Arsenal
        </h2>
        <p className="mt-4 text-[var(--color-text-body)] text-lg max-w-[48ch]">
          Tools, technologies, and platforms I use to build, scale, and maintain modern applications.
        </p>
      </FadeIn>

      {/* Tab bar */}
      <div
        role="tablist"
        aria-label="Skill categories"
        className="flex flex-wrap gap-3 mb-10 p-1.5 rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)] w-fit"
      >
        {skills.map(({ id, label }, idx) => (
          <button
            key={id}
            type="button"
            role="tab"
            id={`tab-${id}`}
            aria-selected={activeTab === idx}
            aria-controls={`panel-${id}`}
            ref={(el) => { tabsRef.current[idx] = el }}
            tabIndex={activeTab === idx ? 0 : -1}
            onClick={() => setActiveTab(idx)}
            onKeyDown={(e) => handleKeyDown(e, idx)}
            className={cn(
              'relative px-5 py-2.5 rounded-xl text-sm font-semibold',
              'transition-all duration-200 focus-visible:outline-none',
              activeTab === idx
                ? 'text-[var(--color-signal-500)] dark:text-[var(--color-signal-400)]'
                : 'text-[var(--color-text-muted)] hover:text-[var(--color-text-heading)]',
            )}
          >
            {activeTab === idx && (
              <motion.span
                layoutId="skills-tab-active"
                className="absolute inset-0 rounded-xl bg-[var(--color-bg)] border border-[var(--color-border-strong)] shadow-sm"
                transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                aria-hidden="true"
              />
            )}
            <span className="relative z-10">{label}</span>
          </button>
        ))}
      </div>

      {/* Panel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active.id}
          role="tabpanel"
          id={`panel-${active.id}`}
          aria-labelledby={`tab-${active.id}`}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        >
          <StaggerChildren
            speed="fast"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
          >
            {active.skills.map(({ name, level }) => (
              <SkillChip key={name} name={name} level={level} />
            ))}
          </StaggerChildren>
        </motion.div>
      </AnimatePresence>

      {/* Level legend */}
      <FadeIn delay={0.3} className="mt-12 pt-6 border-t border-[var(--color-border)]">
        <div className="flex flex-wrap gap-6">
          {(Object.entries(LEVEL_META) as [SkillLevel, typeof LEVEL_META[SkillLevel]][]).map(
            ([level, { label, dots, color }]) => (
              <div key={level} className="flex items-center gap-3 text-xs font-mono font-medium tracking-wide uppercase text-[var(--color-text-muted)]">
                <span className="flex gap-[3px]">
                  {[1, 2, 3].map((n) => (
                    <span
                      key={n}
                      className={cn('w-1.5 h-1.5 rounded-full', n <= dots ? color : 'bg-[var(--color-border)]')}
                    />
                  ))}
                </span>
                {label}
              </div>
            ),
          )}
        </div>
      </FadeIn>
    </SectionWrapper>
  )
}
