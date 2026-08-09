/**
 * motion.ts — Framer Motion variant library
 *
 * All durations and eases derive from the design token values.
 * Components import from here to stay consistent.
 */

import type { Variants, Transition } from 'framer-motion'

// ── EASING PRESETS ─────────────────────────────────────────────────

export const springSnappy: Transition = {
  type: 'spring',
  stiffness: 400,
  damping: 25,
}

export const springSoft: Transition = {
  type: 'spring',
  stiffness: 200,
  damping: 20,
}

// ── PRIMARY VARIANTS ───────────────────────────────────────────────

export const fadeUp: Variants = {
  hidden:  { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0, 0, 0.2, 1] },
  },
}

export const fadeDown: Variants = {
  hidden:  { opacity: 0, y: -12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: [0, 0, 0.2, 1] },
  },
}

export const fadeIn: Variants = {
  hidden:  { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.45, ease: 'easeOut' },
  },
}

export const scaleIn: Variants = {
  hidden:  { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.4, ease: [0.34, 1.56, 0.64, 1] },
  },
}

export const slideLeft: Variants = {
  hidden:  { opacity: 0, x: -28 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.55, ease: [0, 0, 0.2, 1] },
  },
}

export const slideRight: Variants = {
  hidden:  { opacity: 0, x: 28 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.55, ease: [0, 0, 0.2, 1] },
  },
}

export const popIn: Variants = {
  hidden:  { opacity: 0, scale: 0.85, y: 8 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: springSnappy,
  },
}

// ── STAGGER CONTAINERS ────────────────────────────────────────────

export const staggerContainer: Variants = {
  hidden:  {},
  visible: {
    transition: {
      staggerChildren:  0.09,
      delayChildren:    0.12,
    },
  },
}

export const staggerFast: Variants = {
  hidden:  {},
  visible: {
    transition: {
      staggerChildren: 0.05,
      delayChildren:   0.06,
    },
  },
}

export const staggerSlow: Variants = {
  hidden:  {},
  visible: {
    transition: {
      staggerChildren: 0.14,
      delayChildren:   0.18,
    },
  },
}

// ── VIEWPORT DEFAULTS ─────────────────────────────────────────────

export const defaultViewport = {
  once:   true,
  amount: 0.15,
} as const

// ── HOVER MICRO-INTERACTIONS ──────────────────────────────────────

export const cardHover = {
  rest: { y: 0, scale: 1 },
  hover: {
    y: -4,
    scale: 1.01,
    transition: springSoft,
  },
  tap: { scale: 0.99 },
}

export const accentCardHover = {
  rest:  { borderColor: 'rgb(231 231 231)' },
  hover: {
    borderColor: 'rgb(25 94 255 / 0.45)',
    transition: { duration: 0.2 },
  },
}

export const buttonTap = {
  whileHover: { scale: 1.02, y: -1 },
  whileTap:   { scale: 0.97 },
  transition: springSnappy,
}

export const iconBounce = {
  whileHover: { scale: 1.15, rotate: 5 },
  whileTap:   { scale: 0.95 },
  transition: springSnappy,
}

export const navItemHover = {
  whileHover: { y: -1 },
  whileTap:   { scale: 0.98 },
}

// ── TIMELINE LINE DRAW ────────────────────────────────────────────

export const timelineLine: Variants = {
  hidden:  { scaleY: 0, originY: 0 },
  visible: {
    scaleY: 1,
    transition: { duration: 1.2, ease: [0, 0, 0.2, 1] },
  },
}

// ── TEXT CHARACTER ANIMATION ──────────────────────────────────────

export const charContainer: Variants = {
  hidden:  {},
  visible: {
    transition: { staggerChildren: 0.025 },
  },
}

export const charItem: Variants = {
  hidden:  { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.3, ease: [0, 0, 0.2, 1] },
  },
}

// ── FLOATING GRAPHICS ─────────────────────────────────────────────

export const floatVariant = (delay = 0, duration = 6): Variants => ({
  animate: {
    y: [0, -14, 0],
    rotate: [0, 2, -2, 0],
    transition: {
      duration,
      repeat: Infinity,
      ease: 'easeInOut',
      delay,
    },
  },
})

export const orbitVariant: Variants = {
  animate: {
    rotate: 360,
    transition: { duration: 24, repeat: Infinity, ease: 'linear' },
  },
}
