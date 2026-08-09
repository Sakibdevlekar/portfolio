import type { Config } from 'tailwindcss'
import { fontFamily } from 'tailwindcss/defaultTheme'

const config: Config = {
  darkMode: ['class', '[data-theme="dark"]'],
  content: [
    './index.html',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Geist', 'Inter', ...fontFamily.sans],
        body:    ['Geist', 'Inter', ...fontFamily.sans],
        mono:    ['JetBrains Mono', 'SF Mono', ...fontFamily.mono],
      },

      colors: {
        base: {
          50:  '#FFFFFF',
          100: '#F7F9FC',
          200: '#E7E7E7',
          300: '#D1D5DB',
          400: '#9CA3AF',
          500: '#707279',
          600: '#4B4B52',
          700: '#2A2A2E',
          800: '#0F0F0F',
          900: '#0F0F0F',
        },
        signal: {
          300: '#B6E0FF',
          400: '#8DCEFF',
          500: '#195EFF',
          600: '#1449CC',
          700: '#103BA3',
          800: '#0C2D7A',
        },
        lime: {
          400: '#D8FD49',
          500: '#C8ED39',
        },
        depth: {
          800: '#1A1A1A',
          900: '#141414',
          950: '#0F0F0F',
        },
      },

      spacing: {
        section: 'clamp(5rem, 8vw, 8rem)',
      },

      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      },

      boxShadow: {
        accent: '0 0 0 1px #195EFF, 0 0 20px 0 rgb(25 94 255 / 0.25)',
        'accent-strong': '0 0 0 1px #195EFF, 0 0 40px 0 rgb(25 94 255 / 0.4)',
        lime: '0 0 24px 0 rgb(216 253 73 / 0.35)',
        glass: '0 4px 24px rgb(0 0 0 / 0.06)',
        card: '0 1px 3px rgb(0 0 0 / 0.04), 0 4px 12px rgb(0 0 0 / 0.04)',
        'card-hover': '0 4px 24px rgb(0 0 0 / 0.08), 0 8px 32px rgb(0 0 0 / 0.06)',
      },

      backgroundImage: {
        'gradient-brand': 'linear-gradient(135deg, #195EFF 0%, #D8FD49 100%)',
        'gradient-wash': 'linear-gradient(135deg, #FFFFFF 0%, #B6E0FF 100%)',
        'gradient-radial-blue': 'radial-gradient(ellipse at center, #195EFF 0%, transparent 70%)',
        'gradient-radial-lime': 'radial-gradient(ellipse at center, #D8FD49 0%, transparent 70%)',
      },

      animation: {
        'fade-in':        'fadeIn 0.4s cubic-bezier(0.0, 0.0, 0.2, 1) both',
        'slide-up':       'slideUp 0.5s cubic-bezier(0.0, 0.0, 0.2, 1) both',
        'slide-down':     'slideDown 0.3s cubic-bezier(0.0, 0.0, 0.2, 1) both',
        'scale-in':       'scaleIn 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) both',
        'glow-pulse':     'glowPulse 3s ease-in-out infinite',
        'float':          'float 6s ease-in-out infinite',
        'float-slow':     'float 8s ease-in-out infinite',
        'float-delayed':  'float 7s ease-in-out 1s infinite',
        'aurora':         'aurora 12s ease-in-out infinite alternate',
        'text-shimmer':   'textShimmer 3s ease-in-out infinite',
        'spin-slow':      'spin 12s linear infinite',
        'marquee':        'marquee 28s linear infinite',
        'marquee-reverse':'marquee-reverse 32s linear infinite',
        'shimmer-slide':  'shimmerSlide 2.5s ease-in-out infinite',
        'orbit':          'orbit 20s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%':   { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideDown: {
          '0%':   { opacity: '0', transform: 'translateY(-8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%':   { opacity: '0', transform: 'scale(0.92)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 0 1px #195EFF, 0 0 20px 0 rgb(25 94 255 / 0.2)' },
          '50%':       { boxShadow: '0 0 0 1px #195EFF, 0 0 40px 0 rgb(25 94 255 / 0.45)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%':       { transform: 'translateY(-12px) rotate(2deg)' },
        },
        aurora: {
          '0%':   { backgroundPosition: '0% 50%' },
          '50%':  { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
        textShimmer: {
          '0%':   { backgroundPosition: '0% 50%' },
          '100%': { backgroundPosition: '200% 50%' },
        },
        marquee: {
          '0%':   { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'marquee-reverse': {
          '0%':   { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0)' },
        },
        shimmerSlide: {
          '0%':   { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(200%)' },
        },
        orbit: {
          '0%':   { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
      },

      letterSpacing: {
        tighter: '-0.04em',
        tight:   '-0.02em',
        wider:    '0.05em',
        widest:   '0.15em',
      },

      backdropBlur: {
        xs: '4px',
      },

      screens: {
        'xs':   '375px',
        'sm':   '640px',
        'md':   '768px',
        'lg':   '1024px',
        'xl':   '1280px',
        '2xl':  '1440px',
        '3xl':  '1920px',
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
    require('tailwindcss-animate'),
  ],
}

export default config
