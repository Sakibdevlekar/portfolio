import { motion } from 'framer-motion'
import { SectionWrapper } from '../layout/SectionWrapper'
import { FadeIn } from '../animations/FadeIn'
import { StaggerChildren } from '../animations/StaggerChildren'
import { experience } from '../../data/portfolio.data'
import { ABOUT_STATS, SECTION_IDS } from '../../lib/constants'
import { fadeUp, scaleIn } from '../../lib/motion'
import { cn } from '../../lib/utils'
import {
  Cpu, Cloud, Database, Code2, GitBranch, Layers, CheckCircle2, Terminal
} from 'lucide-react'

const CORE_STRENGTHS = [
  {
    icon: Cpu,
    label: 'Backend & APIs',
    desc: 'Scalable REST APIs, Node.js, Express.js, and Event-Driven Systems.',
    bg: 'bg-blue-50/80 dark:bg-blue-500/5',
    border: 'border-blue-200/60 dark:border-blue-500/10 hover:border-blue-300 dark:hover:border-blue-500/30',
    textTitle: 'text-blue-950 dark:text-blue-100',
    textDesc: 'text-blue-800/70 dark:text-blue-200/60',
    iconBg: 'bg-white shadow-sm dark:bg-blue-500/10',
    iconColor: 'text-blue-500',
  },
  {
    icon: Database,
    label: 'Databases & Optimization',
    desc: 'MongoDB aggregation pipelines, indexing, MySQL, PostgreSQL, and Redis.',
    bg: 'bg-purple-50/80 dark:bg-purple-500/5',
    border: 'border-purple-200/60 dark:border-purple-500/10 hover:border-purple-300 dark:hover:border-purple-500/30',
    textTitle: 'text-purple-950 dark:text-purple-100',
    textDesc: 'text-purple-800/70 dark:text-purple-200/60',
    iconBg: 'bg-white shadow-sm dark:bg-purple-500/10',
    iconColor: 'text-purple-500',
  },
  {
    icon: Code2,
    label: 'Security & Auth',
    desc: 'JWT, RBAC, API Key Management, and access control hardening.',
    bg: 'bg-emerald-50/80 dark:bg-emerald-500/5',
    border: 'border-emerald-200/60 dark:border-emerald-500/10 hover:border-emerald-300 dark:hover:border-emerald-500/30',
    textTitle: 'text-emerald-950 dark:text-emerald-100',
    textDesc: 'text-emerald-800/70 dark:text-emerald-200/60',
    iconBg: 'bg-white shadow-sm dark:bg-emerald-500/10',
    iconColor: 'text-emerald-500',
  },
  {
    icon: GitBranch,
    label: 'Testing & Quality',
    desc: 'Jest, Supertest, unit/integration testing, and CI/CD pipelines.',
    bg: 'bg-orange-50/80 dark:bg-orange-500/5',
    border: 'border-orange-200/60 dark:border-orange-500/10 hover:border-orange-300 dark:hover:border-orange-500/30',
    textTitle: 'text-orange-950 dark:text-orange-100',
    textDesc: 'text-orange-800/70 dark:text-orange-200/60',
    iconBg: 'bg-white shadow-sm dark:bg-orange-500/10',
    iconColor: 'text-orange-500',
  },
  {
    icon: Layers,
    label: 'Integrations & Automation',
    desc: 'GoHighLevel, Zapier, n8n, Freshworks, and Kargon integrations for Kickcall.ai.',
    bg: 'bg-pink-50/80 dark:bg-pink-500/5',
    border: 'border-pink-200/60 dark:border-pink-500/10 hover:border-pink-300 dark:hover:border-pink-500/30',
    textTitle: 'text-pink-950 dark:text-pink-100',
    textDesc: 'text-pink-800/70 dark:text-pink-200/60',
    iconBg: 'bg-white shadow-sm dark:bg-pink-500/10',
    iconColor: 'text-pink-500',
  },
  {
    icon: Cloud,
    label: 'Cloud & Infrastructure',
    desc: 'AWS EC2, S3, Docker containerization, and DigitalOcean deployments.',
    bg: 'bg-cyan-50/80 dark:bg-cyan-500/5',
    border: 'border-cyan-200/60 dark:border-cyan-500/10 hover:border-cyan-300 dark:hover:border-cyan-500/30',
    textTitle: 'text-cyan-950 dark:text-cyan-100',
    textDesc: 'text-cyan-800/70 dark:text-cyan-200/60',
    iconBg: 'bg-white shadow-sm dark:bg-cyan-500/10',
    iconColor: 'text-cyan-500',
  },
]

export function About() {
  return (
    <SectionWrapper
      id={SECTION_IDS.about}
      label="About"
      className="bg-base-50 relative overflow-hidden"
    >
      {/* Background Subtle Ambient Glow */}
      <div className="absolute top-0 right-0 -translate-y-12 translate-x-12 w-96 h-96 rounded-full bg-signal-500/5 blur-3xl pointer-events-none" />

      {/* Section Header */}
      <FadeIn className="mb-12">
        <h2 className={cn(
          'font-display font-bold text-base-800',
          'text-[clamp(1.85rem,3.5vw,2.75rem)] tracking-tight leading-[1.15]',
        )}>
          Engineering integrations and backend systems that scale{' '}
          <span className="text-gradient">in production</span>
        </h2>
        <p className="mt-3 text-base-500 text-sm md:text-base max-w-[62ch]">
          Dedicated to building third-party integrations, robust REST APIs, and database optimizations.
        </p>
      </FadeIn>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Main Bio & Philosophy (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Card 1: Overview */}
          <FadeIn className="p-7 rounded-2xl border border-base-200 bg-white dark:bg-base-100 shadow-card hover:border-signal-500/30 transition-all">
            <div className="flex items-center gap-2 mb-4">
              <Terminal className="w-5 h-5 text-signal-600" />
              <h3 className="font-display font-bold text-base-800 text-lg">Engineering Overview</h3>
            </div>
            <div className="space-y-3.5 text-base-600 text-sm md:text-base leading-relaxed">
              <p>
                I am a <strong>Forward Deployed Engineer</strong> based in India with 3+ years of experience building production backend systems and third-party integrations across fast-paced environments like <strong>Bluebash</strong> and <strong>Techlapse</strong>.
              </p>
              <p>
                My core expertise spans connecting Kickcall.ai to customer ecosystems, building modular REST APIs with Node.js and Express.js, and optimizing MongoDB aggregation pipelines. At Bluebash, I architected a reseller platform and cut API latency by <strong>~60%</strong>.
              </p>
              <p>
                I've built integrations with GoHighLevel, Kargon, Zapier, Freshworks, and n8n, contributed to monitoring for <strong>1,500+ distributed proxy resources</strong>, and improved authentication and access control across production systems.
              </p>
            </div>
          </FadeIn>

          {/* Card 2: Core Strengths Bento Grid */}
          <div className="p-7 rounded-2xl border border-base-200 bg-white dark:bg-base-100 shadow-card">
            <h3 className="text-xs font-mono font-medium tracking-widest uppercase text-base-400 mb-5">
              Technical Core Competencies
            </h3>
            <StaggerChildren speed="fast" className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {CORE_STRENGTHS.map(({ icon: Icon, label, desc, bg, border, textTitle, textDesc, iconBg, iconColor }) => (
                <motion.div
                  key={label}
                  variants={fadeUp}
                  className={cn(
                    'flex flex-col gap-3 p-5 rounded-2xl',
                    'border',
                    bg, border,
                    'transition-all duration-300 group',
                    'hover:-translate-y-1 hover:shadow-lg'
                  )}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={cn(
                        'shrink-0 w-10 h-10 rounded-xl flex items-center justify-center',
                        iconBg, iconColor,
                        'transition-colors duration-300',
                      )}
                      aria-hidden="true"
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <p className={cn("text-sm font-bold leading-tight", textTitle)}>{label}</p>
                  </div>
                  <div>
                    <p className={cn("text-xs leading-relaxed", textDesc)}>{desc}</p>
                  </div>
                </motion.div>
              ))}
            </StaggerChildren>
          </div>

        </div>

        {/* Sidebar: Stats & Highlight Bento Cards (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Stats Grid */}
          <StaggerChildren className="grid grid-cols-2 gap-4">
            {ABOUT_STATS.map(({ value, label }) => (
              <motion.div
                key={label}
                variants={scaleIn}
                className={cn(
                  'p-6 rounded-2xl border border-base-200 bg-white dark:bg-base-100 shadow-card',
                  'hover:border-signal-500/40 hover:shadow-accent',
                  'transition-all duration-200 group',
                )}
              >
                <p
                  className={cn(
                    'font-display font-bold text-base-800 mb-1',
                    'text-[clamp(1.65rem,3.2vw,2.25rem)] tracking-tight leading-none',
                    'group-hover:text-signal-600 transition-colors',
                  )}
                >
                  {value}
                </p>
                <p className="text-xs text-base-500 leading-snug">{label}</p>
              </motion.div>
            ))}
          </StaggerChildren>

          {/* Working Philosophy Bento Card */}
          <FadeIn delay={0.25}>
            <div
              className={cn(
                'p-6 rounded-2xl relative overflow-hidden',
                'border border-signal-500/25 bg-depth-900 text-white shadow-xl',
              )}
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-signal-500/10 rounded-full blur-2xl pointer-events-none" />
              <p className="text-xs font-mono uppercase tracking-widest text-signal-400 mb-3 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-signal-400" />
                Engineering Principles
              </p>
              <blockquote className="text-slate-200 text-sm leading-relaxed italic">
                "Ship modular code, measure latency with real data, eliminate bottlenecks early. Clean API contracts and thorough testing guarantee production peace of mind."
              </blockquote>
            </div>
          </FadeIn>

          {/* Current Role Card */}
          <FadeIn delay={0.3}>
            <div className="flex items-center gap-4 p-5 rounded-2xl border border-base-200 bg-white dark:bg-base-100 shadow-card hover:border-signal-500/30 transition-colors">
              <div className="w-3 h-3 rounded-full bg-signal-500 animate-pulse shrink-0" />
              <div>
                <p className="text-xs font-mono text-base-400 uppercase tracking-wider">Current Focus</p>
                <p className="text-sm font-semibold text-base-800">
                  {experience[0]?.role} <span className="font-normal">at</span> {experience[0]?.company}
                </p>
                <p className="text-xs text-base-500 mt-0.5">
                  Connecting Kickcall.ai to customer ecosystems
                </p>
              </div>
            </div>
          </FadeIn>

        </div>

      </div>
    </SectionWrapper>
  )
}
