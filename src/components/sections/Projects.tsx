/**
 * Projects.tsx
 * ─────────────────────────────────────────────────────────────────
 * Featured projects grid.
 *
 * Layout:
 * - Featured (3) in a bento-style top row
 * - Remaining projects in a uniform 3-col grid below
 * - Filter tabs: All | Product | Open Source | Case Study
 * ─────────────────────────────────────────────────────────────────
 */

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SectionWrapper }  from '../layout/SectionWrapper'
import { FadeIn }          from '../animations/FadeIn'
import { StaggerChildren } from '../animations/StaggerChildren'
import { ProjectCard }     from '../ui/ProjectCard'
import { projects }        from '../../data/portfolio.data'
import { SECTION_IDS }     from '../../lib/constants'
import { fadeUp }          from '../../lib/motion'
import { cn }              from '../../lib/utils'
import type { Project }    from '../../data/portfolio.data'

export function Projects() {
  const personalProjects = projects.filter((p) => p.id === 'imagnify' || p.id === 'mcp-integration-gateway')

  return (
    <SectionWrapper
      id={SECTION_IDS.projects}
      label="Projects"
      className="bg-base-100"
    >
      <FadeIn className="mb-10">
        <h2 className={cn(
          'font-display font-bold text-[var(--color-text-heading)]',
          'text-[clamp(1.75rem,3.5vw,2.5rem)]',
          'tracking-tight leading-tight',
        )}>
          Personal Projects
        </h2>
        <p className="mt-3 text-[var(--color-text-body)] max-w-[48ch]">
          Products and tools I've built outside of work.
        </p>
      </FadeIn>

      <StaggerChildren className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {personalProjects.map((p) => (
          <ProjectCard key={p.id} project={p} expanded={true} featured />
        ))}
      </StaggerChildren>

      {/* GitHub CTA */}
      <FadeIn delay={0.3} className="mt-14 text-center">
        <a
          href="https://github.com/Sakibdevlekar"
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            'inline-flex items-center gap-2 px-5 py-2.5 rounded-xl',
            'text-sm font-medium border border-[var(--color-border-strong)]',
            'text-[var(--color-text-heading)] hover:border-[var(--color-signal-500)]/40 hover:text-[var(--color-signal-600)] dark:hover:text-[var(--color-signal-400)]',
            'transition-all duration-150 bg-[var(--color-surface)]',
          )}
        >
          View all repositories on GitHub
        </a>
      </FadeIn>
    </SectionWrapper>
  )
}
