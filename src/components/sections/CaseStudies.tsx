/**
 * CaseStudies.tsx
 * ─────────────────────────────────────────────────────────────────
 * Case study cards for backend architecture and engineering work.
 * ─────────────────────────────────────────────────────────────────
 */

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SectionWrapper }  from '../layout/SectionWrapper'
import { FadeIn }          from '../animations/FadeIn'
import { StaggerChildren } from '../animations/StaggerChildren'
import { SECTION_IDS }     from '../../lib/constants'
import { scaleIn }         from '../../lib/motion'
import { cn }              from '../../lib/utils'
import {
  Server, Cpu, ChevronDown, ChevronUp, CheckCircle2,
} from 'lucide-react'

type CaseStudy = {
  id:           string
  title:        string
  client:       string
  domain:       string
  problem:      string
  solution:     string
  architecture: string[]
  tech:         string[]
  outcomes:     string[]
  lessons:      string[]
  icon:         React.ElementType
  accentClass:  string
}

const CASE_STUDIES: CaseStudy[] = [
  {
    id:      'reseller-saas-platform',
    title:   'Reseller SaaS & Proxy Infrastructure',
    client:  'Bluebash',
    domain:  'Backend Architecture / SaaS Infrastructure',
    icon:    Server,
    accentClass: 'text-signal-600 bg-signal-500/8 border-signal-500/20',
    problem:
      'The platform experienced query latency during peak dashboard operations and subscription management due to unoptimized MongoDB aggregation pipelines. Scalability was impacted by high DB load across distributed proxy resource tracking.',
    solution:
      'Redesigned MongoDB query indexing strategies and restructured aggregation pipelines. Engineered automated event-driven monitoring across 1,500+ distributed proxy resources in 15+ global locations while hardening auth, subscriptions, and billing workflows.',
    architecture: [
      'Node.js & Express.js REST API layer with modular service architecture',
      'Optimized MongoDB aggregation pipelines and compound indexes',
      'Distributed proxy resource monitoring agent and alert system',
      'Subscription, coupon, and bulk management transaction workflows',
      'Role-Based Access Control (RBAC) and JWT security hardening',
      'Automated background telemetry for MRR, LTV, and subscription growth',
    ],
    tech: ['Node.js', 'Express.js', 'MongoDB', 'AWS', 'REST APIs', 'System Design'],
    outcomes: [
      'Cut API response times from 25–30ms down to 7–15ms (~60% improvement)',
      'Engineered automated monitoring for 1,500+ proxy resources across 15+ locations',
      'Onboarded first paid reseller and enabled new B2B revenue stream',
      'Executed production database upgrades with zero downtime',
    ],
    lessons: [
      'Compound index placement matching query execution order is key to eliminating in-memory sorting overhead in MongoDB.',
      'Decoupling billing and subscription validation into async workflows prevents endpoint blocking under heavy concurrent traffic.',
    ],
  },
  {
    id:      'mcp-integration-gateway',
    title:   'MCP Integration Gateway',
    client:  'Personal Project / Open Source',
    domain:  'API Gateway / Tool Integration Platform',
    icon:    Cpu,
    accentClass: 'text-blue-600 bg-blue-50 border-blue-200',
    problem:
      'AI agents and automated services require secure, low-latency access to external APIs without hardcoding authorization logic, rate limits, or credentials into every individual integration.',
    solution:
      'Built a Unified API Gateway using Model Context Protocol (MCP) acting as an Agent-to-Tool bridge. Implemented programmable security policies, rate limiting, access auditing, and cost tracking to connect AI platforms (LiveKit, Vapi, Bland AI, Vocode) to external tools.',
    architecture: [
      'MCP protocol adapter for standardized tool invocation',
      'Express.js & Node.js gateway core with dynamic middleware pipeline',
      'Programmable security policy engine for fine-grained authorization',
      'Rate limiting and access control per tool and client ID',
      'MongoDB database layer for API key management and usage analytics',
    ],
    tech: ['Node.js', 'MCP Protocol', 'MongoDB', 'Express.js', 'API Security', 'System Design'],
    outcomes: [
      'Unified integration bridge connecting AI platforms to thousands of APIs',
      'Enforced programmable security policies, rate limits, and cost tracking',
      'High-throughput proxying with minimal gateway latency overhead',
    ],
    lessons: [
      'Standardized protocol schemas (MCP) drastically reduce integration complexity when connecting dynamic clients to backend services.',
      'In-memory policy evaluation maintains sub-millisecond gateway routing latency.',
    ],
  },
]

function CaseStudyCard({ cs }: { cs: CaseStudy }) {
  const [expanded, setExpanded] = useState(false)
  const Icon = cs.icon

  return (
    <motion.article
      variants={scaleIn}
      className={cn(
        'rounded-2xl border border-base-200 bg-white dark:bg-base-100 overflow-hidden',
        'transition-shadow duration-200',
        expanded ? 'shadow-card-hover' : 'shadow-card',
      )}
      aria-label={`Case study: ${cs.title}`}
    >
      {/* Header */}
      <div className="p-7 pb-5">
        <div className="flex items-start gap-4 mb-5">
          <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center border shrink-0', cs.accentClass)}>
            <Icon className="w-5 h-5" aria-hidden="true" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span className="text-[10px] font-mono font-medium uppercase tracking-widest text-base-400">
                Case Study
              </span>
              <span className="text-base-200">·</span>
              <span className="text-[10px] font-mono text-base-400">{cs.domain}</span>
            </div>
            <h3 className="font-display font-bold text-base-800 text-lg leading-tight">{cs.title}</h3>
            <p className="text-xs text-base-500 mt-0.5">{cs.client}</p>
          </div>
        </div>

        {/* Problem */}
        <div className="mb-4">
          <p className="text-[11px] font-mono uppercase tracking-widest text-base-400 mb-2">Technical Challenge</p>
          <p className="text-sm text-base-600 leading-relaxed">{cs.problem}</p>
        </div>

        {/* Outcomes preview */}
        <div className="grid grid-cols-2 gap-2 mb-5">
          {cs.outcomes.slice(0, 2).map((o) => (
            <div key={o} className="flex items-start gap-2 p-3 rounded-lg bg-base-50 border border-base-100">
              <CheckCircle2 className="w-3.5 h-3.5 text-signal-500 shrink-0 mt-0.5" aria-hidden="true" />
              <span className="text-xs text-base-600 leading-snug">{o}</span>
            </div>
          ))}
        </div>

        {/* Tech chips */}
        <div className="flex flex-wrap gap-1.5">
          {cs.tech.map((t) => (
            <span key={t} className="chip">{t}</span>
          ))}
        </div>
      </div>

      {/* Expand toggle */}
      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        className={cn(
          'w-full flex items-center justify-between px-7 py-3',
          'text-xs font-medium text-base-500 hover:text-base-700',
          'border-t border-base-100 bg-base-50/50 hover:bg-base-50',
          'transition-colors duration-150',
        )}
        aria-expanded={expanded}
        aria-controls={`cs-detail-${cs.id}`}
      >
        <span>{expanded ? 'Show less' : 'Full case study — architecture & technical choices'}</span>
        {expanded
          ? <ChevronUp className="w-4 h-4" aria-hidden="true" />
          : <ChevronDown className="w-4 h-4" aria-hidden="true" />
        }
      </button>

      {/* Expanded detail */}
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            id={`cs-detail-${cs.id}`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0, 0, 0.2, 1] }}
            className="overflow-hidden"
          >
            <div className="px-7 pb-7 pt-4 space-y-6 border-t border-base-100">

              {/* Solution */}
              <div>
                <p className="text-[11px] font-mono uppercase tracking-widest text-base-400 mb-2">Engineered Solution</p>
                <p className="text-sm text-base-600 leading-relaxed">{cs.solution}</p>
              </div>

              {/* Architecture */}
              <div>
                <p className="text-[11px] font-mono uppercase tracking-widest text-base-400 mb-3">System Architecture</p>
                <ol className="space-y-2" aria-label="Architecture steps">
                  {cs.architecture.map((step, i) => (
                    <li key={step} className="flex items-start gap-3 text-sm text-base-600">
                      <span className="shrink-0 w-5 h-5 rounded-full bg-signal-500/10 border border-signal-500/20 text-signal-700 text-[10px] font-mono font-bold flex items-center justify-center mt-0.5">
                        {i + 1}
                      </span>
                      {step}
                    </li>
                  ))}
                </ol>
              </div>

              {/* All outcomes */}
              <div>
                <p className="text-[11px] font-mono uppercase tracking-widest text-base-400 mb-3">Key Impact & Results</p>
                <ul className="space-y-1.5" aria-label="Outcomes">
                  {cs.outcomes.map((o) => (
                    <li key={o} className="flex items-start gap-2 text-sm text-base-600">
                      <span className="text-signal-500 shrink-0 mt-0.5" aria-hidden="true">▸</span>
                      {o}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Lessons */}
              <div>
                <p className="text-[11px] font-mono uppercase tracking-widest text-base-400 mb-3">Key Takeaways</p>
                <ul className="space-y-2" aria-label="Lessons learned">
                  {cs.lessons.map((l) => (
                    <li key={l} className="flex items-start gap-2 p-3 rounded-lg bg-signal-500/5 border border-signal-500/15 text-xs text-base-700 leading-relaxed">
                      <span className="shrink-0 mt-0.5" aria-hidden="true">💡</span>
                      {l}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  )
}

export function CaseStudies() {
  return (
    <SectionWrapper
      id={SECTION_IDS.caseStudies}
      label="Case Studies"
      className="bg-base-100"
    >
      <FadeIn className="mb-12">
        <h2 className={cn(
          'font-display font-bold text-base-800',
          'text-[clamp(1.75rem,3.5vw,2.5rem)] tracking-tight leading-tight',
        )}>
          Backend Architecture in depth
        </h2>
        <p className="mt-3 text-base-500 max-w-[50ch]">
          System architecture, database optimization, and high-performance API design.
        </p>
      </FadeIn>

      <StaggerChildren className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {CASE_STUDIES.map((cs) => (
          <CaseStudyCard key={cs.id} cs={cs} />
        ))}
      </StaggerChildren>
    </SectionWrapper>
  )
}
