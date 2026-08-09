import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { AuroraBackground } from './AuroraBackground'
import { useReducedMotion } from '../../hooks'

export function HeroTechBackground() {
  const reduced = useReducedMotion()
  const [isClient, setIsClient] = useState(false)
  const [dimensions, setDimensions] = useState({ w: 1000, h: 800 })

  useEffect(() => {
    setIsClient(true)
    setDimensions({ w: window.innerWidth, h: window.innerHeight })
    
    const handleResize = () => setDimensions({ w: window.innerWidth, h: window.innerHeight })
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // Generate deterministic but random-looking beams so they don't jump on React re-renders
  // We use fixed arrays to avoid hydration mismatch, then randomize strictly on client
  const beamCountH = 12
  const beamCountV = 8
  const nodeCount = 15

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {/* 1. Base Aurora Background */}
      <AuroraBackground intensity={0.55} />
      
      {/* 2. Sleek Engineering Grid */}
      <div className="absolute inset-0 bg-grid opacity-[0.25] dark:opacity-40" />
      
      {/* 3. Gorgeous Ambient Glows behind the grid */}
      <div className="absolute -top-[20%] -left-[10%] w-[70%] h-[70%] bg-purple-500/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-[20%] -right-[10%] w-[60%] h-[80%] bg-signal-500/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute -bottom-[20%] left-[20%] w-[50%] h-[50%] bg-pink-500/10 blur-[100px] rounded-full pointer-events-none" />

      {/* 4. Masks to fade out edges seamlessly into the body */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,var(--color-bg)_100%)]" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[var(--color-bg)]" />

      {/* 4. Animated Data Streams (Fiber Optic Beams) */}
      {isClient && !reduced && (
        <div className="absolute inset-0 opacity-70 mix-blend-screen dark:mix-blend-color-dodge">
          {Array.from({ length: beamCountH }).map((_, i) => {
            const top = Math.random() * 100
            const duration = Math.random() * 3 + 4
            const delay = Math.random() * 5
            const reverse = Math.random() > 0.5
            return (
              <div
                key={`h-${i}`}
                className="absolute h-[1px] w-[150px] bg-gradient-to-r from-transparent via-signal-500 to-transparent"
                style={{
                  top: `${top}%`,
                  animation: `beam-horizontal ${duration}s linear ${delay}s infinite ${reverse ? 'reverse' : 'normal'}`,
                  opacity: 0,
                  boxShadow: '0 0 10px 1px var(--color-signal-500)'
                }}
              />
            )
          })}
          
          {Array.from({ length: beamCountV }).map((_, i) => {
            const left = Math.random() * 100
            const duration = Math.random() * 3 + 4
            const delay = Math.random() * 5
            const reverse = Math.random() > 0.5
            return (
              <div
                key={`v-${i}`}
                className="absolute w-[1px] h-[150px] bg-gradient-to-b from-transparent via-brand-lime to-transparent"
                style={{
                  left: `${left}%`,
                  animation: `beam-vertical ${duration}s linear ${delay}s infinite ${reverse ? 'reverse' : 'normal'}`,
                  opacity: 0,
                  boxShadow: '0 0 10px 1px var(--color-brand-lime)'
                }}
              />
            )
          })}
        </div>
      )}

      {/* 5. Glowing Network Nodes */}
      {isClient && !reduced && (
        <svg className="absolute inset-0 w-full h-full opacity-60" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="node-glow-blue" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="var(--color-signal-500)" stopOpacity="1" />
              <stop offset="100%" stopColor="var(--color-signal-500)" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="node-glow-lime" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="var(--color-brand-lime)" stopOpacity="1" />
              <stop offset="100%" stopColor="var(--color-brand-lime)" stopOpacity="0" />
            </radialGradient>
          </defs>
          {Array.from({ length: nodeCount }).map((_, i) => {
            const isLime = Math.random() > 0.7
            const cx = Math.random() * dimensions.w
            const cy = Math.random() * dimensions.h
            return (
              <motion.circle
                key={`node-${i}`}
                cx={cx}
                cy={cy}
                r={Math.random() * 3 + 1.5}
                fill={isLime ? "url(#node-glow-lime)" : "url(#node-glow-blue)"}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: [0, 0.8, 0], scale: [0, 1.5, 0] }}
                transition={{
                  duration: Math.random() * 3 + 2,
                  repeat: Infinity,
                  delay: Math.random() * 4,
                  ease: "easeInOut"
                }}
              />
            )
          })}
        </svg>
      )}

      <style>{`
        @keyframes beam-horizontal {
          0% { transform: translateX(-200px); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translateX(100vw); opacity: 0; }
        }
        @keyframes beam-vertical {
          0% { transform: translateY(-200px); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translateY(100vh); opacity: 0; }
        }
      `}</style>
    </div>
  )
}
