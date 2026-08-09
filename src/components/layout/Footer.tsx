/**
 * Footer.tsx
 */

import { Github, Linkedin, Mail } from 'lucide-react'
import { identity } from '../../data/portfolio.data'
import { NAV_ITEMS } from '../../lib/constants'
import { scrollToSection } from '../../lib/navigation'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer
      className="relative border-t border-blue-100 dark:border-base-800 bg-[#dbeafe] dark:bg-base-950 overflow-hidden"
      role="contentinfo"
      aria-label="Site footer"
    >
      {/* Uniform digital pixel noise pattern matching the reference image */}
      <div 
        className="absolute inset-0 z-0 opacity-100 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='24' height='24' xmlns='http://www.w3.org/2000/svg'%3E%3Crect x='0' y='0' width='4' height='4' fill='rgba(255,255,255,0.6)'/%3E%3Crect x='8' y='8' width='4' height='4' fill='rgba(255,255,255,0.3)'/%3E%3Crect x='16' y='4' width='4' height='4' fill='rgba(255,255,255,0.5)'/%3E%3Crect x='4' y='16' width='4' height='4' fill='rgba(255,255,255,0.2)'/%3E%3Crect x='12' y='20' width='4' height='4' fill='rgba(255,255,255,0.4)'/%3E%3Crect x='20' y='12' width='4' height='4' fill='rgba(255,255,255,0.7)'/%3E%3C/svg%3E")`,
          backgroundSize: '24px 24px'
        }}
      />
      {/* Soft overlay to ensure text readability */}
      <div 
        className="absolute inset-0 z-0 bg-white/40 dark:bg-base-950/80 pointer-events-none"
      />

      <div className="relative z-10 container-wide py-12">
        <div className="grid sm:grid-cols-3 gap-8 mb-10">
          <div>
            <p className="font-display font-bold text-base-800 mb-2">
              {identity.name}
            </p>
            <p className="text-xs text-base-500 leading-relaxed max-w-[28ch]">
              {identity.tagline}
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <p className="text-[10px] font-mono uppercase tracking-widest text-base-400 mb-3">
              Navigation
            </p>
            <ul className="space-y-2" role="list">
              {NAV_ITEMS.map(({ label, href }) => (
                <li key={href}>
                  <a
                    href={href}
                    onClick={(e) => {
                      e.preventDefault()
                      scrollToSection(href)
                    }}
                    className="text-sm text-base-500 hover:text-base-800 transition-colors"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-[10px] font-mono uppercase tracking-widest text-base-400 mb-3">
              Connect
            </p>
            <div className="flex flex-col gap-2">
              <a
                href={identity.links.github}
                target="_blank"
                rel="me noopener noreferrer"
                className="flex items-center gap-2 text-sm text-base-500 hover:text-base-800 transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-3.5 h-3.5" aria-hidden="true" />
                GitHub
              </a>
              <a
                href={identity.links.linkedin}
                target="_blank"
                rel="me noopener noreferrer"
                className="flex items-center gap-2 text-sm text-base-500 hover:text-base-800 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-3.5 h-3.5" aria-hidden="true" />
                LinkedIn
              </a>
              <a
                href={`mailto:${identity.links.email}`}
                className="flex items-center gap-2 text-sm text-base-500 hover:text-base-800 transition-colors"
                aria-label="Email"
              >
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                Email
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-6 border-t border-base-200">
          <p className="text-xs text-base-400">
            © {year} {identity.name}. All rights reserved.
          </p>
          <p className="text-xs text-base-400">
            Built with React · TypeScript · Tailwind · Framer Motion
          </p>
        </div>
      </div>
    </footer>
  )
}
