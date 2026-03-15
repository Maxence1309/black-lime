import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        lime: {
          DEFAULT: '#6BED1C',
          glow: 'rgba(107,237,28,0.15)',
          faint: 'rgba(107,237,28,0.06)',
        },
      },
      fontFamily: {
        bebas: ['var(--font-bebas)', 'sans-serif'],
        chakra: ['var(--font-chakra)', 'sans-serif'],
        mono: ['var(--font-space)', 'monospace'],
      },
      animation: {
        'ticker': 'ticker 24s linear infinite',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'glitch': 'glitch 5s infinite',
        'scan': 'scan 8s linear infinite',
      },
      keyframes: {
        ticker: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        glitch: {
          '0%, 93%, 100%': { textShadow: 'none', transform: 'translateX(0)' },
          '94%': { textShadow: '2px 0 #ff00ff, -2px 0 #00ffff', transform: 'translateX(-1px)' },
          '96%': { textShadow: '-2px 0 #ff00ff, 2px 0 #00ffff', transform: 'translateX(1px)' },
          '98%': { textShadow: '1px 0 #ff00ff, -1px 0 #00ffff', transform: 'translateX(0)' },
        },
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
      },
      backgroundImage: {
        'grid-lime': `linear-gradient(rgba(107,237,28,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(107,237,28,0.05) 1px, transparent 1px)`,
      },
      backgroundSize: {
        'grid': '60px 60px',
      },
    },
  },
  plugins: [],
}

export default config
