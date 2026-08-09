/**
 * FloatingShapes.tsx
 * Decorative SVG graphics — rings, dots, and geometric accents
 * anchored to section backgrounds. Pure CSS + framer float.
 */

import { motion } from 'framer-motion'
import { floatVariant } from '../../lib/motion'
import { useReducedMotion } from '../../hooks'

interface FloatingShapesProps {
  variant?: 'hero' | 'light' | 'accent'
  className?: string
}

export function FloatingShapes({ variant = 'light', className = '' }: FloatingShapesProps) {
  const reduced = useReducedMotion()

  const opacity = variant === 'hero' ? 0.9 : variant === 'accent' ? 0.7 : 0.5

  if (reduced) return null

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {/* Large ring — top right */}
      <motion.div
        variants={floatVariant(0, 8)}
        animate="animate"
        className="absolute -top-16 -right-16 w-72 h-72 rounded-full border-[2px] border-signal-500/40"
        style={{ opacity }}
      />

      {/* Lime dot cluster */}
      <motion.div
        variants={floatVariant(0.5, 7)}
        animate="animate"
        className="absolute top-1/4 right-[12%] w-3 h-3 rounded-full bg-lime-400/60 blur-[1px]"
      />
      <motion.div
        variants={floatVariant(1, 9)}
        animate="animate"
        className="absolute top-[38%] right-[18%] w-1.5 h-1.5 rounded-full bg-signal-400/80"
      />

      {/* Blue arc — bottom left */}
      <motion.svg
        variants={floatVariant(0.3, 10)}
        animate="animate"
        className="absolute -bottom-8 -left-8 w-48 h-48"
        viewBox="0 0 200 200"
        fill="none"
        style={{ opacity }}
      >
        <circle
          cx="100"
          cy="100"
          r="80"
          stroke="url(#arc-gradient)"
          strokeWidth="2.5"
          strokeDasharray="8 12"
        />
        <defs>
          <linearGradient id="arc-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#195EFF" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#D8FD49" stopOpacity="0.5" />
          </linearGradient>
        </defs>
      </motion.svg>

      {/* Crosshair grid marker */}
      <motion.div
        variants={floatVariant(0.8, 6)}
        animate="animate"
        className="absolute bottom-[20%] right-[8%] w-16 h-16"
        style={{ opacity: opacity * 0.8 }}
      >
        <div className="absolute top-1/2 left-0 right-0 h-px bg-signal-500/50" />
        <div className="absolute left-1/2 top-0 bottom-0 w-px bg-signal-500/50" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full border-[2px] border-signal-400/80" />
      </motion.div>

      {variant === 'hero' && (
        <>
          {/* Orbiting lime ring */}
          <motion.div
            variants={floatVariant(0.2, 12)}
            animate="animate"
            className="absolute top-[15%] left-[5%] w-32 h-32"
          >
            <div className="absolute inset-0 rounded-full border-[2px] border-lime-400/40 animate-orbit origin-center">
              <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-lime-400/70" />
            </div>
          </motion.div>

          {/* Soft blue blob */}
          <div className="absolute top-[60%] left-[20%] w-64 h-64 rounded-full bg-signal-500/10 blur-3xl" />
        </>
      )}
    </div>
  )
}
