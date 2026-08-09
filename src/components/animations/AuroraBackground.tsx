/**
 * AuroraBackground.tsx
 * Kickcall-branded aurora: blue, light blue, and lime mesh blobs.
 */

import { useReducedMotion } from '../../hooks'

interface AuroraBackgroundProps {
  className?: string
  intensity?: number
}

export function AuroraBackground({
  className = '',
  intensity = 0.4,
}: AuroraBackgroundProps) {
  const reduced = useReducedMotion()

  return (
    <div
      className={`aurora-root ${className}`}
      aria-hidden="true"
      style={{ '--aurora-opacity': intensity } as React.CSSProperties}
    >
      <div className="aurora-noise" />

      {!reduced && (
        <>
          <div className="aurora-blob aurora-blob-main" />
          <div className="aurora-blob aurora-blob-accent" />
        </>
      )}

      {reduced && <div className="aurora-static" />}

      <style>{`
        .aurora-root {
          position: absolute;
          inset: 0;
          overflow: hidden;
          z-index: 0;
          background: var(--color-bg);
          transition: background-color var(--duration-slow) var(--ease-out);
        }

        .aurora-noise {
          position: absolute;
          inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E");
          background-size: 128px 128px;
          z-index: 4;
          pointer-events: none;
          opacity: 0.8;
          mix-blend-mode: overlay;
        }

        .aurora-blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(120px);
          opacity: var(--aurora-opacity, 0.4);
          will-change: transform;
          mix-blend-mode: normal;
        }

        .aurora-blob-main {
          width: 50vw;
          height: 50vh;
          background: radial-gradient(ellipse at center,
            rgba(25, 94, 255, 0.15) 0%,
            transparent 70%
          );
          top: -10%;
          left: 10%;
          animation: auroraMain 20s ease-in-out infinite alternate;
        }

        .aurora-blob-accent {
          width: 40vw;
          height: 40vh;
          background: radial-gradient(ellipse at center,
            rgba(216, 253, 73, 0.08) 0%,
            transparent 70%
          );
          bottom: 10%;
          right: -5%;
          animation: auroraAccent 25s ease-in-out infinite alternate-reverse;
        }

        @keyframes auroraMain {
          0%   { transform: translate(0, 0) scale(1); }
          50%  { transform: translate(5vw, 5vh) scale(1.1); }
          100% { transform: translate(-3vw, -2vh) scale(0.95); }
        }

        @keyframes auroraAccent {
          0%   { transform: translate(0, 0) scale(1); }
          50%  { transform: translate(-4vw, -4vh) scale(1.05); }
          100% { transform: translate(2vw, 3vh) scale(0.95); }
        }

        .aurora-static {
          position: absolute;
          inset: 0;
          background: radial-gradient(
            ellipse at 30% 20%,
            rgba(25, 94, 255, 0.1) 0%,
            transparent 60%
          );
        }

        @media (prefers-reduced-motion: reduce) {
          .aurora-blob { animation: none; }
        }
      `}</style>
    </div>
  )
}
