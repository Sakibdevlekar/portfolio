/**
 * Hero.tsx — Modern Portfolio Hero Layout
 */

import { motion } from 'framer-motion'
import { ArrowDown, Github, Linkedin, MapPin, FileText } from 'lucide-react'
import { FloatingShapes }         from '../animations/FloatingShapes'
import { HeroTechBackground }     from '../animations/HeroTechBackground'
import { TypewriterText }         from '../animations/TypewriterText'
import { Magnetic }               from '../animations/Magnetic'
import { ArchitectureCarousel }   from '../animations/ArchitectureCarousel'
import { identity }               from '../../data/portfolio.data'
import { HERO_ROLES, SECTION_IDS } from '../../lib/constants'
import { cn }                     from '../../lib/utils'
import { scrollToSection }        from '../../lib/navigation'
import { fadeUp, fadeIn, staggerContainer, scaleIn, buttonTap } from '../../lib/motion'

export function Hero() {
  return (
    <section
      id={SECTION_IDS.hero}
      className="relative min-h-[100dvh] flex flex-col justify-center overflow-hidden bg-[var(--color-bg)] pt-20 pb-16 transition-colors duration-500"
      aria-label="Introduction"
    >
      <HeroTechBackground />
      <FloatingShapes variant="hero" />

      <div className="relative z-10 container-wide flex flex-col justify-center min-h-[calc(100dvh-5rem)]">

        <motion.div
          className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-12 items-center"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          <div className="lg:col-span-7 flex flex-col items-start">

            <motion.div variants={scaleIn} className="mb-6">
              <span
                className={cn(
                  'inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full',
                  'text-[11px] font-mono font-bold tracking-widest uppercase',
                  'bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-400 backdrop-blur-md shadow-sm',
                )}
              >
                <span
                  className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" style={{ animation: 'glowPulse 2s ease-in-out infinite' }}
                  aria-hidden="true"
                />
                {identity.available ? 'Available for new roles' : 'Currently engaged'}
              </span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className={cn(
                'font-display font-extrabold text-[var(--color-text-heading)] mb-4',
                'text-[clamp(3rem,6vw,5rem)]',
                'leading-[1.05] tracking-tighter',
              )}
            >
              {identity.name}
            </motion.h1>

            <motion.div
              variants={fadeUp}
              className={cn(
                'font-display font-bold mb-8',
                'text-[clamp(1.25rem,2.5vw,1.8rem)]',
                'leading-tight tracking-tight',
              )}
            >
              <TypewriterText
                words={HERO_ROLES}
                className="text-gradient"
              />
            </motion.div>

            <motion.p
              variants={fadeUp}
              className={cn(
                'text-[var(--color-text-body)] text-lg leading-relaxed mb-10',
                'max-w-[50ch]',
              )}
            >
              Forward Deployed Engineer with 3+ years of experience building production backend systems and third-party integrations. Currently building at{' '}
              <a
                href="https://bluebash.co"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--color-signal-500)] font-semibold link-hover hover:text-[var(--color-signal-600)] transition-colors"
              >
                Bluebash
              </a>
              .
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="flex flex-wrap items-center gap-4 mb-12 w-full sm:w-auto"
            >
              <Magnetic>
                <motion.button
                  type="button"
                  onClick={() => scrollToSection(SECTION_IDS.about)}
                  className="btn-primary"
                  {...buttonTap}
                >
                  Explore Profile
                  <ArrowDown className="w-4 h-4" aria-hidden="true" />
                </motion.button>
              </Magnetic>

              <Magnetic>
                <motion.a
                  href={`${import.meta.env.BASE_URL}Sakib_Devlekar_Backend_Engineer.pdf`}
                  download="Sakib_Devlekar_Backend_Engineer.pdf"
                  className="btn-ghost"
                  {...buttonTap}
                >
                  <FileText className="w-4 h-4 text-[var(--color-signal-500)]" aria-hidden="true" />
                  Resume
                </motion.a>
              </Magnetic>

              <Magnetic>
                <motion.a
                  href={identity.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    'inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full',
                    'text-sm font-semibold text-[var(--color-text-heading)]',
                    'border border-[var(--color-border)] hover:border-[var(--color-border-strong)] hover:bg-[var(--color-surface)]',
                    'transition-all duration-200 shadow-sm hover:shadow-md',
                  )}
                  {...buttonTap}
                >
                  <Github className="w-4 h-4" aria-hidden="true" />
                  GitHub
                </motion.a>
              </Magnetic>
            </motion.div>

            <motion.div
              variants={fadeIn}
              className="flex flex-wrap items-center gap-6 text-[var(--color-text-soft)] text-sm font-mono"
            >
              <span className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[var(--color-signal-500)]" aria-hidden="true" />
                {identity.location}
              </span>

              <span className="w-px h-4 bg-[var(--color-border)]" aria-hidden="true" />

              <a
                href={identity.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 link-hover hover:text-[var(--color-signal-500)] transition-colors"
              >
                <Linkedin className="w-4 h-4" aria-hidden="true" />
                LinkedIn
              </a>

              <span className="w-px h-4 bg-[var(--color-border)]" aria-hidden="true" />

              <a
                href={identity.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 link-hover hover:text-[var(--color-signal-500)] transition-colors"
              >
                <Github className="w-4 h-4" aria-hidden="true" />
                Sakibdevlekar
              </a>
            </motion.div>

          </div>

          <motion.div
            variants={fadeUp}
            className="lg:col-span-5 w-full"
          >
            <ArchitectureCarousel />
          </motion.div>

        </motion.div>
      </div>
    </section>
  )
}
