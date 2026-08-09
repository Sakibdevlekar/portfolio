/**
 * Experience.tsx
 * ─────────────────────────────────────────────────────────────────
 * Animated vertical timeline displaying work experience & education.
 * ─────────────────────────────────────────────────────────────────
 */

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { SectionWrapper }  from '../layout/SectionWrapper'
import { FadeIn }          from '../animations/FadeIn'
import { experience } from '../../data/portfolio.data'
import { SECTION_IDS }     from '../../lib/constants'
import { cn }              from '../../lib/utils'

function TimelineDot({ active = false }: { active?: boolean }) {
  return (
    <div
      className={cn(
        'relative z-10 w-3 h-3 rounded-full border-2 shrink-0',
        active
          ? 'border-signal-500 bg-signal-500'
          : 'border-base-300 bg-white dark:bg-base-900',
      )}
      aria-hidden="true"
    >
      {active && (
        <span className="absolute inset-[-4px] rounded-full bg-signal-500/20 animate-ping" />
      )}
    </div>
  )
}

export function Experience() {
  const lineRef = useRef<HTMLDivElement>(null)
  const lineInView = useInView(lineRef, { once: true, amount: 0.1 })

  return (
    <SectionWrapper
      id={SECTION_IDS.experience}
      label="Experience"
      className="bg-base-50"
    >
      {/* Heading */}
      <FadeIn className="mb-14">
        <h2 className={cn(
          'font-display font-bold text-base-800',
          'text-[clamp(1.75rem,3.5vw,2.5rem)]',
          'tracking-tight leading-tight',
        )}>
          Where I've worked
        </h2>
      </FadeIn>

      {/* Timeline container */}
      <div className="relative">

        {/* Vertical line */}
        <div
          ref={lineRef}
          className="absolute left-[19px] top-2 bottom-0 w-[2px] bg-base-200 origin-top"
          aria-hidden="true"
        >
          <motion.div
            className="absolute inset-0 bg-gradient-to-b from-signal-500 via-signal-500/40 to-base-200 origin-top"
            initial={{ scaleY: 0 }}
            animate={lineInView ? { scaleY: 1 } : { scaleY: 0 }}
            transition={{ duration: 1.4, ease: [0, 0, 0.2, 1], delay: 0.2 }}
          />
        </div>

        {/* Entries */}
        <div className="pl-12 space-y-14">

          {/* Work Experiences */}
          {experience.map((exp, idx) => (
            <div key={`${exp.company}-${idx}`} className="relative">
              {/* Dot */}
              <div className="absolute -left-12 w-10 flex justify-center top-1.5">
                <TimelineDot active={idx === 0} />
              </div>

              <FadeIn>
                {/* Header */}
                <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                  <div>
                    <h3 className="text-lg font-display font-bold text-base-800">
                      {exp.company}
                    </h3>
                    <p className="text-sm font-medium text-signal-700 mt-0.5">
                      {exp.role}
                      <span className="mx-2 text-base-300 font-normal">·</span>
                      <span className="text-base-500 font-normal capitalize">{exp.type}</span>
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className={cn(
                      'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full',
                      'text-[11px] font-mono font-medium',
                      idx === 0
                        ? 'bg-signal-500/8 border border-signal-500/20 text-signal-600'
                        : 'bg-white dark:bg-base-900 border border-base-200 text-base-600',
                    )}>
                      {idx === 0 && <span className="w-1.5 h-1.5 rounded-full bg-signal-500" />}
                      {exp.startDate} – {exp.endDate}
                    </span>
                    <p className="text-xs text-base-400 mt-1">{exp.location}</p>
                  </div>
                </div>
              </FadeIn>

              {/* Highlights */}
              <FadeIn delay={0.1} className="mt-3">
                <ul className="space-y-2 text-sm text-base-600 leading-relaxed">
                  {exp.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-signal-500 shrink-0 mt-1">▸</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </FadeIn>

              {/* Tag strip */}
              <FadeIn delay={0.2} className="mt-4 flex flex-wrap gap-1.5">
                {exp.tags.map((t) => (
                  <span key={t} className="chip">{t}</span>
                ))}
              </FadeIn>
            </div>
          ))}



        </div>
      </div>
    </SectionWrapper>
  )
}
