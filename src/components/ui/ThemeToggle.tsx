import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Monitor, Sun, Moon, Check } from 'lucide-react'
import { useTheme, Theme } from '../../context/ThemeContext'
import { cn } from '../../lib/utils'

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const [open, setOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  const options: { value: Theme; label: string; icon: React.ElementType }[] = [
    { value: 'system', label: 'System', icon: Monitor },
    { value: 'light', label: 'Light', icon: Sun },
    { value: 'dark', label: 'Dark', icon: Moon },
  ]

  const currentOption = options.find((o) => o.value === theme) || options[0]
  const CurrentIcon = currentOption.icon

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <div className="relative" ref={menuRef}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={cn(
          'flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-mono font-medium',
          'border border-base-300 dark:border-white/20 bg-white/80 dark:bg-depth-900/80 backdrop-blur-md',
          'text-base-700 dark:text-slate-200 hover:border-signal-500/50 hover:text-signal-600 dark:hover:text-signal-400',
          'transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-signal-500/40',
        )}
        aria-label="Select theme"
        aria-expanded={open}
      >
        <CurrentIcon className="w-4 h-4 text-[var(--color-text-muted)] group-hover:text-[var(--color-signal-500)] transition-colors" />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className={cn(
              'absolute right-0 mt-2 w-36 py-1.5 rounded-xl z-[60]',
              'bg-white dark:bg-depth-900 border border-base-200 dark:border-white/15',
              'shadow-xl backdrop-blur-xl',
            )}
          >
            {options.map((opt) => {
              const Icon = opt.icon
              const isSelected = theme === opt.value
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => {
                    setTheme(opt.value)
                    setOpen(false)
                  }}
                  className={cn(
                    'w-full flex items-center justify-between px-3.5 py-2 text-xs font-mono font-medium',
                    'transition-colors duration-150',
                    isSelected
                      ? 'text-signal-600 dark:text-signal-400 bg-signal-500/10'
                      : 'text-base-600 dark:text-slate-300 hover:bg-base-100 dark:hover:bg-white/5',
                  )}
                >
                  <div className="flex items-center gap-2">
                    <Icon className="w-3.5 h-3.5" />
                    <span>{opt.label}</span>
                  </div>
                  {isSelected && <Check className="w-3.5 h-3.5 text-signal-500" />}
                </button>
              )
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
