/**
 * Nav.tsx
 * Sticky navigation bar for the single-page portfolio.
 */

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Download, Github, Linkedin } from 'lucide-react'
import { cn } from '../../lib/utils'
import { NAV_ITEMS, SECTION_IDS } from '../../lib/constants'
import { identity } from '../../data/portfolio.data'
import { staggerContainer, fadeUp } from '../../lib/motion'
import { scrollToSection, normalizeSectionId } from '../../lib/navigation'

import { ThemeToggle } from '../ui/ThemeToggle'

const resumeHref = `${import.meta.env.BASE_URL}Sakib_Devlekar_Backend_Engineer.pdf`

interface NavProps {
  currentSection?: string
}

export function Nav({ currentSection }: NavProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  const activeSection = currentSection || SECTION_IDS.hero
  const isOnHero = activeSection === SECTION_IDS.hero
  const usesDarkBg = scrolled || !isOnHero

  const handleNavClick = (href: string) => {
    setMobileOpen(false)
    scrollToSection(href)
  }

  return (
    <>
      <header
        role="banner"
        className={cn(
          'fixed top-0 left-0 right-0 z-[30] transition-all duration-300',
          usesDarkBg
            ? 'bg-[var(--color-surface)]/80 backdrop-blur-md border-b border-[var(--color-border)] py-3'
            : 'bg-transparent py-5',
        )}
      >
        <nav
          className="container-wide flex items-center justify-between"
          aria-label="Main navigation"
        >
          <a
            href="#hero"
            onClick={(e) => { e.preventDefault(); handleNavClick('#hero') }}
            className="flex items-center gap-2 group focus-visible:outline-offset-4"
            aria-label="Home"
          >
            <span
              className={cn(
                'w-8 h-8 rounded-lg flex items-center justify-center',
                'text-xs font-mono font-bold tracking-tight',
                'border border-signal-500/30 bg-signal-500/8',
                'text-signal-600 transition-all duration-200',
                'group-hover:bg-signal-500/15 group-hover:border-signal-500/50',
              )}
              aria-hidden="true"
            >
              SD
            </span>
            <span
              className={cn(
                'font-display font-semibold text-sm tracking-tight',
                'text-[var(--color-text-heading)]',
                'transition-colors duration-200',
              )}
            >
              {identity.name}
            </span>
          </a>

          <ul
            className="hidden md:flex items-center gap-1"
            role="list"
          >
            {NAV_ITEMS.map(({ label, href }) => {
              const targetSection = normalizeSectionId(href)
              const isActive = activeSection === targetSection
              return (
                <li key={href}>
                  <a
                    href={href}
                    onClick={(e) => { e.preventDefault(); handleNavClick(href) }}
                    className={cn(
                      'relative px-3 py-1.5 rounded-md text-sm font-medium',
                      'transition-colors duration-150',
                      'focus-visible:outline-offset-2',
                      isActive
                        ? 'text-[var(--color-text-heading)]'
                        : 'text-[var(--color-text-muted)] hover:text-[var(--color-text-heading)]'
                    )}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 rounded-md bg-signal-500/10 border border-signal-500/20"
                        transition={{ type: 'spring', duration: 0.4 }}
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative">{label}</span>
                  </a>
                </li>
              )
            })}
          </ul>

          <div className="hidden md:flex items-center gap-3">
            {identity.available && (
              <span className="badge-available text-[11px]">
                Open to work
              </span>
            )}

            <a
              href={identity.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className={cn(
                'p-1.5 rounded-md transition-colors duration-150',
                'text-[var(--color-text-muted)] hover:text-[var(--color-text-heading)]'
              )}
            >
              <Github className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={identity.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className={cn(
                'p-1.5 rounded-md transition-colors duration-150',
                'text-[var(--color-text-muted)] hover:text-[var(--color-text-heading)]'
              )}
            >
              <Linkedin className="w-4 h-4" aria-hidden="true" />
            </a>

            {/* <ThemeToggle /> */}

            <a
              href={resumeHref}
              download
              className={cn(
                'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md',
                'text-sm font-medium transition-all duration-150',
                'border border-signal-500/40 text-signal-600 dark:text-signal-400',
                'hover:bg-signal-500/8 hover:border-signal-500/60',
                'focus-visible:outline-offset-2',
              )}
              aria-label="Download resume PDF"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              Resume
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className={cn(
              'md:hidden p-2 rounded-md transition-colors duration-150',
              'text-[var(--color-text-heading)]'
            )}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
          >
            {mobileOpen
              ? <X className="w-5 h-5" aria-hidden="true" />
              : <Menu className="w-5 h-5" aria-hidden="true" />
            }
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-[25] bg-depth-900/60 backdrop-blur-sm md:hidden"
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
            />

            <motion.div
              key="drawer"
              id="mobile-nav-drawer"
              role="dialog"
              aria-label="Mobile navigation"
              aria-modal="true"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25, ease: [0, 0, 0.2, 1] }}
              className={cn(
                'fixed top-[60px] left-4 right-4 z-[28] md:hidden',
                'glass rounded-2xl p-6',
                'border border-base-200/60',
              )}
            >
              <motion.ul
                className="flex flex-col gap-1 mb-6"
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
                role="list"
              >
                {NAV_ITEMS.map(({ label, href }) => {
                  const targetSection = normalizeSectionId(href)
                  const isActive = activeSection === targetSection
                  return (
                    <motion.li key={href} variants={fadeUp}>
                      <a
                        href={href}
                        onClick={(e) => { e.preventDefault(); handleNavClick(href) }}
                        className={cn(
                          'block px-4 py-3 rounded-xl text-base font-medium',
                          'transition-colors duration-150',
                          isActive
                            ? 'text-signal-600 bg-signal-500/8'
                            : 'text-base-600 hover:text-base-800 hover:bg-base-100',
                        )}
                        aria-current={isActive ? 'page' : undefined}
                      >
                        {label}
                      </a>
                    </motion.li>
                  )
                })}
              </motion.ul>

              <div className="flex items-center justify-between pt-4 border-t border-base-200 dark:border-white/10">
                {/* <ThemeToggle /> */}
                <a
                  href={resumeHref}
                  download
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium border border-signal-500/40 text-signal-600 dark:text-signal-400 hover:bg-signal-500/8"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  Resume
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
