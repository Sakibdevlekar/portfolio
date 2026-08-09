'use client'

import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from 'framer-motion'
import { Server, Database, Globe, Activity, Cpu, Zap, Box, Key, Network } from 'lucide-react'
import { useState, useRef, useEffect } from 'react'

const nodeColors = [
  { border: 'border-blue-500/40', shadow: 'shadow-[0_0_20px_rgba(59,130,246,0.2)]', text: 'text-blue-600 dark:text-blue-400' },
  { border: 'border-purple-500/40', shadow: 'shadow-[0_0_20px_rgba(168,85,247,0.2)]', text: 'text-purple-600 dark:text-purple-400' },
  { border: 'border-emerald-500/40', shadow: 'shadow-[0_0_20px_rgba(16,185,129,0.2)]', text: 'text-emerald-600 dark:text-emerald-400' },
  { border: 'border-pink-500/40', shadow: 'shadow-[0_0_20px_rgba(236,72,153,0.2)]', text: 'text-pink-600 dark:text-pink-400' },
]

const architectures = [
  {
    id: 'global-edge',
    name: 'Global Edge Proxy',
    desc: 'Low-latency routing across global POPs.',
    nodes: [
      { id: 'n1', Icon: Globe, label: 'Edge', x: 50, y: 70 },
      { id: 'n2', Icon: Server, label: 'Node API', x: 220, y: 170 },
      { id: 'n3', Icon: Activity, label: 'Telemetry', x: 380, y: 70 },
      { id: 'n4', Icon: Database, label: 'MongoDB', x: 220, y: 280 },
    ],
    connections: [
      { path: 'M 80 100 L 250 200', activeAt: 1 },
      { path: 'M 250 200 L 420 100', activeAt: 2 },
      { path: 'M 250 200 L 250 320', activeAt: 3 },
    ]
  },
  {
    id: 'event-driven',
    name: 'Event-Driven Microservices',
    desc: 'Decoupled async message processing.',
    nodes: [
      { id: 'n1', Icon: Box, label: 'Producer', x: 50, y: 170 },
      { id: 'n2', Icon: Zap, label: 'Event Bus', x: 220, y: 170 },
      { id: 'n3', Icon: Cpu, label: 'Worker A', x: 380, y: 70 },
      { id: 'n4', Icon: Cpu, label: 'Worker B', x: 380, y: 280 },
    ],
    connections: [
      { path: 'M 80 200 L 250 200', activeAt: 1 },
      { path: 'M 250 200 L 420 100', activeAt: 2 },
      { path: 'M 250 200 L 420 320', activeAt: 2 },
    ]
  },
  {
    id: 'caching-layer',
    name: 'Distributed Caching',
    desc: 'Sub-millisecond query optimization.',
    nodes: [
      { id: 'n1', Icon: Server, label: 'API Gateway', x: 50, y: 170 },
      { id: 'n2', Icon: Key, label: 'Redis Auth', x: 220, y: 70 },
      { id: 'n3', Icon: Database, label: 'Replica DB', x: 380, y: 280 },
      { id: 'n4', Icon: Network, label: 'Load Balancer', x: 220, y: 170 },
    ],
    connections: [
      { path: 'M 80 200 L 250 200', activeAt: 1 },
      { path: 'M 250 200 L 250 100', activeAt: 2 },
      { path: 'M 250 200 L 420 320', activeAt: 3 },
    ]
  }
]

export function ArchitectureCarousel() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [activeStep, setActiveStep] = useState(0)
  const ref = useRef<HTMLDivElement>(null)

  // 3D Tilt Effect Setup
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 })
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 })

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['7deg', '-7deg'])
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-7deg', '7deg'])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const width = rect.width
    const height = rect.height
    const mouseX = e.clientX - rect.left
    const mouseY = e.clientY - rect.top
    const xPct = mouseX / width - 0.5
    const yPct = mouseY / height - 0.5
    x.set(xPct)
    y.set(yPct)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  // Node Animation Cycle
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 4)
    }, 1800)
    return () => clearInterval(interval)
  }, [activeIndex])

  // Carousel Auto-Play
  useEffect(() => {
    const carouselInterval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % architectures.length)
      setActiveStep(0) // Reset animation step on change
    }, 7200) // Change architecture every 4 cycles
    return () => clearInterval(carouselInterval)
  }, [])

  const currentArch = architectures[activeIndex]

  return (
    <div className="w-full relative flex flex-col items-center perspective-1000">
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
        }}
        className="relative w-full max-w-lg h-[320px] sm:h-[360px] md:h-[400px] rounded-3xl bg-white/60 dark:bg-base-900/60 backdrop-blur-2xl border border-base-200/50 shadow-[0_8px_40px_rgb(25,94,255,0.12)] flex items-center justify-center cursor-crosshair group overflow-hidden mb-8 transition-[box-shadow,height] duration-500 hover:shadow-[0_8px_50px_rgb(25,94,255,0.2)]"
      >
        {/* Premium animated top gradient border */}
        <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-signal-500 via-purple-500 to-brand-lime opacity-40 group-hover:opacity-100 transition-opacity duration-500" />
        {/* Deep Glow */}
        <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-[var(--color-signal-500)] to-[var(--color-brand-lime)] opacity-[0.15] blur-2xl group-hover:opacity-30 transition-opacity duration-1000" />

        {/* Inner Glass Pattern */}
        <div className="absolute inset-0 bg-grid opacity-[0.05] dark:opacity-10 pointer-events-none" />

        {/* Dynamic Background Pulse */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-[var(--color-signal-500)]/10 to-transparent pointer-events-none"
          animate={{ opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Persistent SVG Defs for Gradients and Filters (fixes dark mode/flicker bugs) */}
        <svg className="absolute w-0 h-0 pointer-events-none">
          <defs>
            <linearGradient id="glowLineCarousel1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="var(--color-signal-500)" stopOpacity="0.2" />
              <stop offset="100%" stopColor="var(--color-brand-lime)" stopOpacity="1" />
            </linearGradient>
            <linearGradient id="glowLineCarousel2" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.2" />
              <stop offset="100%" stopColor="var(--color-signal-500)" stopOpacity="1" />
            </linearGradient>
            <filter id="glowCarousel" filterUnits="userSpaceOnUse" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
            <filter id="glowCarouselStrong" filterUnits="userSpaceOnUse" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="8" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>
        </svg>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentArch.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
          >
            {/* Responsive Scaling Wrapper */}
            <div className="relative w-[500px] h-[400px] scale-[0.6] sm:scale-[0.8] md:scale-100 transform origin-center flex-shrink-0 pointer-events-auto">
              {/* SVG Data Lines */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none">
              {/* Static Dashed Paths */}
              {currentArch.connections.map((conn, i) => (
                <path key={`static-${i}`} d={conn.path} stroke="var(--color-border-strong)" strokeWidth="1" strokeDasharray="4 4" fill="none" className="opacity-40" />
              ))}

              {/* Animated Glowing Paths */}
              {currentArch.connections.map((conn, i) => (
                <motion.path
                  key={`anim-${i}`}
                  d={conn.path}
                  stroke={i % 2 === 0 ? "url(#glowLineCarousel1)" : "url(#glowLineCarousel2)"}
                  strokeWidth="2"
                  fill="none"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{
                    pathLength: activeStep >= conn.activeAt ? 1 : 0,
                    opacity: activeStep >= conn.activeAt ? 1 : 0
                  }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  filter="url(#glowCarousel)"
                />
              ))}

              {/* Moving Sparks (Full Capability) */}
              {currentArch.connections.map((conn, i) => {
                const match = conn.path.match(/M\s*(\d+)\s+(\d+)\s+L\s*(\d+)\s+(\d+)/);
                if (match) {
                  const cx = [parseInt(match[1]), parseInt(match[3])];
                  const cy = [parseInt(match[2]), parseInt(match[4])];
                  return (
                    <motion.circle
                      key={`spark-${i}`}
                      r="4"
                      fill={i % 2 === 0 ? "var(--color-brand-lime)" : "var(--color-signal-500)"}
                      filter="url(#glowCarouselStrong)"
                      initial={{ opacity: 0 }}
                      animate={{ cx, cy, opacity: activeStep >= conn.activeAt ? [0, 1, 0] : 0 }}
                      transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.4 }}
                    />
                  );
                }
                return null;
              })}
            </svg>

            {/* Nodes */}
            {currentArch.nodes.map((node, i) => {
              const Icon = node.Icon
              const isActive = activeStep >= i
              const color = nodeColors[i % 4]
              return (
                <motion.div
                  key={node.id}
                  className="absolute flex flex-col items-center gap-2"
                  style={{ top: node.y, left: node.x }}
                >
                  <div className={`w-14 h-14 rounded-2xl border flex items-center justify-center transition-all duration-500 relative ${isActive ? `bg-[var(--color-surface)] ${color.border} ${color.shadow} -translate-y-1 z-10` : 'bg-[var(--color-bg)] border-[var(--color-border)]'}`}>
                    <Icon className={`w-6 h-6 relative z-10 transition-colors duration-500 ${isActive ? color.text : 'text-[var(--color-text-muted)]'}`} />
                  </div>
                  <span className="font-mono text-[10px] font-bold tracking-widest text-[var(--color-text-heading)] uppercase bg-[var(--color-surface)]/80 px-2 py-1 rounded-md backdrop-blur-md border border-[var(--color-border)]">{node.label}</span>
                </motion.div>
              )
            })}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Floating Status HUD */}
        <motion.div
          className="absolute bottom-4 left-4 md:bottom-6 md:left-6 px-3 md:px-4 py-2 rounded-xl bg-[var(--color-surface)]/90 backdrop-blur-md border border-[var(--color-border-strong)] flex flex-col gap-1 z-10"
        >
          <div className="flex items-center gap-2">
            <span className={`w-2 h-2 rounded-full bg-[var(--color-brand-lime)] animate-pulse`} />
            <span className="font-mono text-[10px] font-bold text-[var(--color-text-heading)] uppercase tracking-wider">
              System Active
            </span>
          </div>
          <span className="font-mono text-[9px] text-[var(--color-text-muted)] max-w-[120px] truncate">
            {activeStep === 0 && 'Awaiting payload...'}
            {activeStep === 1 && 'Processing events...'}
            {activeStep === 2 && 'Executing workers...'}
            {activeStep === 3 && 'Finalizing task...'}
          </span>
        </motion.div>
      </motion.div>

      {/* Carousel Controls & HUD */}
      <div className="w-full max-w-lg flex flex-col gap-4 relative group">
        <div className="flex items-center justify-between px-6 py-4 bg-white/60 dark:bg-base-900/60 backdrop-blur-xl border border-base-200/50 rounded-2xl shadow-lg transition-all duration-500 hover:border-signal-500/40 hover:shadow-xl">
          {/* Subtle top border for the info card */}
          <div className="absolute top-0 inset-x-4 h-[1px] bg-gradient-to-r from-signal-500 via-purple-500 to-brand-lime opacity-30 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="flex flex-col">
            <span className="font-mono text-[10px] uppercase font-bold text-[var(--color-signal-500)] mb-1 tracking-widest">
              Architecture {activeIndex + 1}/{architectures.length}
            </span>
            <AnimatePresence mode="wait">
              <motion.h3
                key={currentArch.id}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="font-display text-base md:text-lg font-bold text-[var(--color-text-heading)] leading-tight"
              >
                {currentArch.name}
              </motion.h3>
            </AnimatePresence>
            <span className="text-xs text-[var(--color-text-muted)] mt-1">{currentArch.desc}</span>
          </div>

          {/* Indicators */}
          <div className="flex gap-2">
            {architectures.map((_, i) => (
              <button
                key={i}
                aria-label={`View slide ${i + 1}`}
                onClick={() => { setActiveIndex(i); setActiveStep(0); }}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${activeIndex === i ? 'w-6 bg-[var(--color-brand-lime)]' : 'bg-[var(--color-border-strong)] hover:bg-[var(--color-signal-500)]'}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
