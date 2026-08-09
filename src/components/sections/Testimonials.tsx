/**
 * Testimonials.tsx — Phase 4
 * Placeholder section — no fabricated testimonials.
 * Replace the TESTIMONIALS array when real ones are available.
 */

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SectionWrapper } from '../layout/SectionWrapper'
import { FadeIn }         from '../animations/FadeIn'
import { cn }             from '../../lib/utils'
import { ExternalLink, Star }  from 'lucide-react'

// ── Add real testimonials here when available ──────────────────────
// Each entry: { name, role, company, avatar?, quote }
const TESTIMONIALS: Array<{
  name:    string
  role:    string
  company: string
  avatar?: string
  quote:   string
}> = [
  {
    name: "Akshay Jadhav",
    role: "Founder",
    company: "Techlapse Pvt Ltd",
    quote: "I had the pleasure of mentoring Sakib Devlekar in backend development, covering technologies such as Node.js, MongoDB, AWS, and more. Throughout our time together, Sakib demonstrated an exceptional ability to grasp complex concepts quickly and apply them effectively in real-world scenarios. Their dedication to continuous learning and problem-solving skills set them apart as a promising developer. I do not doubt that Sakib will excel in any challenging environment and contribute significantly to any team they join."
  },
  {
    name: "Sanmati Pol",
    role: "AI Engineer",
    company: "Freelance", // Based on the role listed (AI Engineer), or leave blank. Let's use the role as title.
    quote: "Sakib Develkar consistently impressed me with their problem-solving skills and ability to deliver efficient solutions. When faced with a complex technical challenge during our project, they took a methodical approach, researching various solutions and ultimately developing a clean and efficient codebase. Their strong foundation in JavaScript, HTML5, CSS3, and Tailwind CSS allowed them to create a user-friendly and visually appealing interface for our application. I highly recommend Sakib for any full-stack development role"
  }
]
// ──────────────────────────────────────────────────────────────────

export function Testimonials() {
  const [activeIdx, setActiveIdx] = useState(0)

  // Section hidden entirely until at least one real testimonial exists
  if (TESTIMONIALS.length === 0) return null

  const active = TESTIMONIALS[activeIdx]

  return (
    <SectionWrapper
      id="testimonials"
      className="bg-[var(--color-bg)]"
    >
      <FadeIn className="mb-12 text-center">
        <h2 className={cn(
          'font-display font-bold text-base-800',
          'text-[clamp(1.75rem,3.5vw,2.5rem)] tracking-tight leading-tight',
        )}>
          What people say
        </h2>
        <p className="mt-4 text-base-500 max-w-2xl mx-auto">
          Feedback from people I've had the pleasure of working with.
        </p>
      </FadeIn>

      <div className="max-w-4xl mx-auto flex flex-col items-center">
        {/* Active Testimonial Display */}
        <div className="w-full relative flex flex-col mb-12 min-h-[160px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIdx}
              initial={{ opacity: 0, y: 5, filter: 'blur(2px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -5, filter: 'blur(2px)' }}
              transition={{ duration: 0.25 }}
              className="flex flex-col w-full"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between w-full mb-5 gap-2">
                <div className="text-left">
                  <h3 className="font-semibold text-gray-900 dark:text-gray-100 text-[15px]">{active.name}</h3>
                  <p className="text-[13px] text-gray-500 dark:text-gray-400">{active.company && `${active.company}, `}{active.role}</p>
                </div>
                <div className="flex gap-1 text-[#f5c611]">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current border-none" />)}
                </div>
              </div>

              <blockquote className="text-[14px] sm:text-[15px] text-gray-700 dark:text-gray-300 leading-relaxed font-normal">
                "{active.quote}"
              </blockquote>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation Pills */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          {TESTIMONIALS.map((t, idx) => {
            const isActive = idx === activeIdx
            return (
              <button
                key={t.name}
                onClick={() => setActiveIdx(idx)}
                className={cn(
                  "flex items-center gap-3 px-6 py-3 rounded-[2rem] transition-all duration-300 text-left",
                  isActive 
                    ? "bg-gradient-to-r from-[#bce0fd] to-[#e4f2fe] dark:from-blue-900/60 dark:to-transparent border border-transparent scale-[1.02] shadow-[0_4px_20px_rgb(0,112,243,0.1)]" 
                    : "bg-[#f3f4f6] dark:bg-[#1a1c23] hover:bg-[#e5e7eb] dark:hover:bg-[#23252f] border border-transparent"
                )}
              >
                <div className={cn(
                  "w-10 h-10 rounded-full flex items-center justify-center text-[15px] font-bold transition-colors shrink-0",
                  isActive ? "bg-[#fac314] text-yellow-900" : "bg-[#e5e7eb] dark:bg-gray-800 text-gray-500"
                )}>
                  {t.name.charAt(0)}
                </div>
                <div className="flex flex-col">
                  <span className={cn("text-[15px] font-semibold leading-tight mb-0.5", isActive ? "text-gray-900 dark:text-gray-100" : "text-gray-700 dark:text-gray-400")}>{t.name}</span>
                  <span className={cn("text-[13px] leading-tight", isActive ? "text-[#5f748d] dark:text-gray-300" : "text-gray-500")}>{t.company && `${t.company}, `}{t.role}</span>
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </SectionWrapper>
  )
}
