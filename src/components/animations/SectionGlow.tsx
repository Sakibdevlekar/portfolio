/**
 * SectionGlow.tsx
 * Ambient gradient washes for light sections — Kickcall soft blue wash.
 */

interface SectionGlowProps {
  position?: 'top-right' | 'top-left' | 'bottom-right' | 'center'
  intensity?: 'subtle' | 'medium'
  className?: string
}

const POSITION_CLASSES: Record<NonNullable<SectionGlowProps['position']>, string> = {
  'top-right':    'top-0 right-0 -translate-y-1/4 translate-x-1/4',
  'top-left':     'top-0 left-0 -translate-y-1/4 -translate-x-1/4',
  'bottom-right': 'bottom-0 right-0 translate-y-1/4 translate-x-1/4',
  'center':       'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2',
}

export function SectionGlow({
  position = 'top-right',
  intensity = 'subtle',
  className = '',
}: SectionGlowProps) {
  const size = intensity === 'medium' ? 'w-[32rem] h-[32rem]' : 'w-96 h-96'
  const opacity = intensity === 'medium' ? 'opacity-60' : 'opacity-40'

  return (
    <div
      className={`pointer-events-none absolute ${POSITION_CLASSES[position]} ${className}`}
      aria-hidden="true"
    >
      <div
        className={`${size} rounded-full blur-3xl ${opacity}`}
        style={{
          background: 'radial-gradient(circle, rgb(141 206 255 / 0.35) 0%, rgb(25 94 255 / 0.08) 45%, transparent 70%)',
        }}
      />
      <div
        className={`absolute top-1/3 left-1/3 w-48 h-48 rounded-full blur-2xl ${opacity}`}
        style={{
          background: 'radial-gradient(circle, rgb(216 253 73 / 0.12) 0%, transparent 70%)',
        }}
      />
    </div>
  )
}
