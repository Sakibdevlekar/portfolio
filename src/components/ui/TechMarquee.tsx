/**
 * TechMarquee.tsx
 * Infinite horizontal scroll for tech stack chips with pause-on-hover.
 */

import { cn } from '../../lib/utils'

interface TechMarqueeProps {
  items: string[]
  className?: string
  dark?: boolean
}

export function TechMarquee({ items, className = '', dark = false }: TechMarqueeProps) {
  const doubled = [...items, ...items]

  return (
    <div className={cn('relative overflow-hidden mask-fade-x', className)}>
      <div className="marquee-track flex items-center gap-3 py-1">
        {doubled.map((tech, i) => (
          <span
            key={`${tech}-${i}`}
            className={cn(
              'shrink-0 px-3.5 py-1.5 rounded-lg text-xs font-mono',
              'border transition-all duration-200 cursor-default',
              dark
                ? 'text-slate-300 border-white/10 bg-white/[0.04] hover:border-signal-500/40 hover:text-signal-400 hover:bg-signal-500/10 hover:-translate-y-0.5'
                : 'text-base-600 border-base-200 bg-white hover:border-signal-500/35 hover:text-signal-600 hover:shadow-sm hover:-translate-y-0.5',
            )}
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  )
}
