import { SectionWrapper }  from '../layout/SectionWrapper'
import { FadeIn }          from '../animations/FadeIn'
import { StaggerChildren } from '../animations/StaggerChildren'
import { ProjectCard }     from '../ui/ProjectCard'
import { bluebashWork }    from '../../data/portfolio.data'
import { SECTION_IDS }     from '../../lib/constants'
import { cn }              from '../../lib/utils'

export function BluebashWork() {
  return (
    <SectionWrapper
      id={SECTION_IDS.bluebashWork}
      label="Bluebash Work"
      className="bg-base-50"
    >
      <FadeIn className="mb-10">
        <h2 className={cn(
          'font-display font-bold text-[var(--color-text-heading)]',
          'text-[clamp(1.75rem,3.5vw,2.5rem)]',
          'tracking-tight leading-tight',
        )}>
          Bluebash Work
        </h2>
        <p className="mt-3 text-[var(--color-text-body)] max-w-[48ch]">
          In-house products and client systems I've built while at Bluebash.
        </p>
      </FadeIn>

      <StaggerChildren className="flex flex-col gap-6">
        {bluebashWork.map((p) => (
          <ProjectCard key={p.id} project={p} expanded={true} featured />
        ))}
      </StaggerChildren>

    </SectionWrapper>
  )
}
