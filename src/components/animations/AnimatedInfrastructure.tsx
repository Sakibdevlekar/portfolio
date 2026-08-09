'use client'

import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { Server, Database, Globe, Activity, ShieldAlert } from 'lucide-react'
import { useEffect, useState, useRef } from 'react'

const nodeColors = [
  { border: 'border-blue-500/40', shadow: 'shadow-[0_0_20px_rgba(59,130,246,0.2)]', text: 'text-blue-600 dark:text-blue-400' },
  { border: 'border-purple-500/40', shadow: 'shadow-[0_0_20px_rgba(168,85,247,0.2)]', text: 'text-purple-600 dark:text-purple-400' },
  { border: 'border-emerald-500/40', shadow: 'shadow-[0_0_20px_rgba(16,185,129,0.2)]', text: 'text-emerald-600 dark:text-emerald-400' },
  { border: 'border-pink-500/40', shadow: 'shadow-[0_0_20px_rgba(236,72,153,0.2)]', text: 'text-pink-600 dark:text-pink-400' },
]

export function AnimatedInfrastructure() {
  const [activeNode, setActiveNode] = useState(0)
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

  // Node Cycle
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveNode((prev) => (prev + 1) % 4)
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="w-full relative h-[500px] flex items-center justify-center perspective-1000">
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="relative w-full max-w-lg h-[400px] rounded-3xl bg-[var(--color-surface)] border border-[var(--color-border-strong)] shadow-2xl flex items-center justify-center cursor-crosshair group overflow-hidden"
      >
        {/* Glow behind the card */}
        <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-[var(--color-signal-500)] to-[var(--color-brand-lime)] opacity-20 blur-xl group-hover:opacity-40 transition-opacity duration-1000" style={{ transform: "translateZ(-50px)" }} />

        {/* Inner Glass Pattern */}
        <div className="absolute inset-0 bg-grid opacity-[0.03] dark:opacity-10 pointer-events-none" />

        {/* Dynamic Background Pulse */}
        <motion.div 
          className="absolute inset-0 bg-gradient-to-br from-[var(--color-signal-500)]/10 via-purple-500/5 to-transparent pointer-events-none"
          animate={{ opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Persistent SVG Defs for Gradients and Filters */}
        <svg className="absolute w-0 h-0 pointer-events-none">
          <defs>
            <linearGradient id="glowLineInfra1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="var(--color-signal-500)" stopOpacity="0.2" />
              <stop offset="100%" stopColor="var(--color-brand-lime)" stopOpacity="0.8" />
            </linearGradient>
            <linearGradient id="glowLineInfra2" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.2" />
              <stop offset="100%" stopColor="var(--color-signal-500)" stopOpacity="0.8" />
            </linearGradient>
            <filter id="glowInfra" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
            <filter id="glowInfraStrong" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="8" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>
        </svg>

        {/* SVG Data Lines */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ transform: "translateZ(20px)" }}>
          {/* Paths connecting nodes */}
          <path d="M 80 100 L 250 200" stroke="var(--color-border-strong)" strokeWidth="1" strokeDasharray="4 4" fill="none" className="opacity-40" />
          <path d="M 250 200 L 420 100" stroke="var(--color-border-strong)" strokeWidth="1" strokeDasharray="4 4" fill="none" className="opacity-40" />
          <path d="M 250 200 L 250 320" stroke="var(--color-border-strong)" strokeWidth="1" strokeDasharray="4 4" fill="none" className="opacity-40" />

          {/* Animated Glowing Paths */}
          <motion.path
            d="M 80 100 L 250 200"
            stroke="url(#glowLineInfra1)"
            strokeWidth="2"
            fill="none"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: activeNode >= 1 ? 1 : 0, opacity: activeNode >= 1 ? 1 : 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            filter="url(#glowInfra)"
          />
          <motion.path
            d="M 250 200 L 420 100"
            stroke="url(#glowLineInfra2)"
            strokeWidth="2"
            fill="none"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: activeNode >= 2 ? 1 : 0, opacity: activeNode >= 2 ? 1 : 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            filter="url(#glowInfra)"
          />
          <motion.path
            d="M 250 200 L 250 320"
            stroke="url(#glowLineInfra1)"
            strokeWidth="2"
            fill="none"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: activeNode >= 3 ? 1 : 0, opacity: activeNode >= 3 ? 1 : 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            filter="url(#glowInfra)"
          />

          {/* Moving Sparks */}
          <motion.circle r="4" fill="var(--color-brand-lime)" filter="url(#glowInfraStrong)" initial={{ opacity: 0 }} animate={{ cx: [80, 250], cy: [100, 200], opacity: activeNode >= 1 ? [0, 1, 0] : 0 }} transition={{ duration: 1.5, repeat: Infinity, delay: 0 }} />
          <motion.circle r="4" fill="var(--color-signal-500)" filter="url(#glowInfraStrong)" initial={{ opacity: 0 }} animate={{ cx: [250, 420], cy: [200, 100], opacity: activeNode >= 2 ? [0, 1, 0] : 0 }} transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }} />
          <motion.circle r="4" fill="var(--color-brand-lime)" filter="url(#glowInfraStrong)" initial={{ opacity: 0 }} animate={{ cx: [250, 250], cy: [200, 320], opacity: activeNode >= 3 ? [0, 1, 0] : 0 }} transition={{ duration: 1.5, repeat: Infinity, delay: 1 }} />
        </svg>

        {/* Nodes */}
        
        {/* Node 1: Edge */}
        <motion.div className="absolute top-[70px] left-[50px] flex flex-col items-center gap-2" style={{ transform: "translateZ(40px)" }}>
          <div className={`w-14 h-14 rounded-2xl border flex items-center justify-center transition-all duration-500 relative ${activeNode >= 0 ? `bg-[var(--color-surface)] ${nodeColors[0].border} ${nodeColors[0].shadow} scale-110 z-10` : 'bg-[var(--color-bg)] border-[var(--color-border)]'}`}>
            <Globe className={`w-6 h-6 relative z-10 transition-colors duration-500 ${activeNode >= 0 ? nodeColors[0].text : 'text-[var(--color-text-muted)]'}`} />
          </div>
          <span className="font-mono text-[10px] font-bold tracking-widest text-[var(--color-text-heading)] uppercase bg-[var(--color-surface)]/80 px-2 py-1 rounded-md backdrop-blur-md border border-[var(--color-border)]">Edge</span>
        </motion.div>

        {/* Node 2: Core API */}
        <motion.div className="absolute top-[170px] left-[220px] flex flex-col items-center gap-2" style={{ transform: "translateZ(60px)" }}>
          <div className={`w-16 h-16 rounded-2xl border flex items-center justify-center transition-all duration-500 relative ${activeNode >= 1 ? `bg-[var(--color-surface)] ${nodeColors[1].border} ${nodeColors[1].shadow} scale-110 z-10` : 'bg-[var(--color-bg)] border-[var(--color-border)]'}`}>
            <Server className={`w-7 h-7 relative z-10 transition-colors duration-500 ${activeNode >= 1 ? nodeColors[1].text : 'text-[var(--color-text-muted)]'}`} />
          </div>
          <span className="font-mono text-[10px] font-bold tracking-widest text-[var(--color-text-heading)] uppercase bg-[var(--color-surface)]/80 px-2 py-1 rounded-md backdrop-blur-md border border-[var(--color-border)]">Node.js API</span>
        </motion.div>

        {/* Node 3: Analytics */}
        <motion.div className="absolute top-[70px] right-[50px] flex flex-col items-center gap-2" style={{ transform: "translateZ(40px)" }}>
          <div className={`w-14 h-14 rounded-2xl border flex items-center justify-center transition-all duration-500 relative ${activeNode >= 2 ? `bg-[var(--color-surface)] ${nodeColors[2].border} ${nodeColors[2].shadow} scale-110 z-10` : 'bg-[var(--color-bg)] border-[var(--color-border)]'}`}>
            <Activity className={`w-6 h-6 relative z-10 transition-colors duration-500 ${activeNode >= 2 ? nodeColors[2].text : 'text-[var(--color-text-muted)]'}`} />
          </div>
          <span className="font-mono text-[10px] font-bold tracking-widest text-[var(--color-text-heading)] uppercase bg-[var(--color-surface)]/80 px-2 py-1 rounded-md backdrop-blur-md border border-[var(--color-border)]">Telemetry</span>
        </motion.div>

        {/* Node 4: DB */}
        <motion.div className="absolute bottom-[40px] left-[220px] flex flex-col items-center gap-2" style={{ transform: "translateZ(40px)" }}>
          <div className={`w-14 h-14 rounded-2xl border flex items-center justify-center transition-all duration-500 relative ${activeNode >= 3 ? `bg-[var(--color-surface)] ${nodeColors[3].border} ${nodeColors[3].shadow} scale-110 z-10` : 'bg-[var(--color-bg)] border-[var(--color-border)]'}`}>
            <Database className={`w-6 h-6 relative z-10 transition-colors duration-500 ${activeNode >= 3 ? nodeColors[3].text : 'text-[var(--color-text-muted)]'}`} />
          </div>
          <span className="font-mono text-[10px] font-bold tracking-widest text-[var(--color-text-heading)] uppercase bg-[var(--color-surface)]/80 px-2 py-1 rounded-md backdrop-blur-md border border-[var(--color-border)]">MongoDB</span>
        </motion.div>

        {/* Floating Status HUD */}
        <motion.div 
          className="absolute bottom-6 left-6 px-4 py-2 rounded-xl bg-[var(--color-surface)]/90 backdrop-blur-md border border-[var(--color-border-strong)] flex flex-col gap-1 z-10"
          style={{ transform: "translateZ(80px)" }}
        >
          <div className="flex items-center gap-2">
            <span className={`w-2 h-2 rounded-full ${activeNode === 3 ? 'bg-[var(--color-brand-lime)]' : 'bg-[var(--color-signal-500)]'} animate-pulse`} />
            <span className="font-mono text-[10px] font-bold text-[var(--color-text-heading)] uppercase tracking-wider">
              System Status
            </span>
          </div>
          <span className="font-mono text-[9px] text-[var(--color-text-muted)] max-w-[120px] truncate">
            {activeNode === 0 && 'Receiving payload...'}
            {activeNode === 1 && 'Processing events...'}
            {activeNode === 2 && 'Pumping analytics...'}
            {activeNode === 3 && 'Committing to DB...'}
          </span>
        </motion.div>

        {/* Security / WAF Badge */}
        <motion.div 
          className="absolute bottom-6 right-6 flex items-center gap-2 px-3 py-1.5 rounded-lg border border-[var(--color-border-strong)] bg-[var(--color-surface)]"
          style={{ transform: "translateZ(50px)" }}
          whileHover={{ scale: 1.05, borderColor: 'var(--color-brand-lime)' }}
        >
          <ShieldAlert className="w-3.5 h-3.5 text-[var(--color-brand-lime)]" />
          <span className="font-mono text-[9px] font-bold uppercase tracking-widest text-[var(--color-text-muted)]">WAF Active</span>
        </motion.div>

      </motion.div>
    </div>
  )
}
