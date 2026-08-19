/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        doom: {
          950: '#040705',
          900: '#080d0a',
          850: '#0c1410',
          800: '#101c15',
          750: '#15241b',
          700: '#1c3125',
          600: '#254232',
          500: '#325d46',
          400: '#4e8568',
          border: 'rgba(0, 240, 118, 0.18)',
          'border-gold': 'rgba(212, 175, 55, 0.25)',
          surface: 'rgba(12, 20, 16, 0.75)',
          card: 'rgba(14, 25, 19, 0.85)',
          hover: 'rgba(0, 240, 118, 0.08)',
        },
        emerald: {
          neon: '#00ff88',
          glow: '#00f076',
          vibrant: '#05c46b',
          deep: '#038e4d',
          dark: '#014d28',
        },
        gold: {
          royal: '#d4af37',
          light: '#f3d267',
          dark: '#9a7b1b',
        }
      },
      fontFamily: {
        serif: ['Cinzel', 'Cinzel Decorative', 'Georgia', 'serif'],
        sans: ['Outfit', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"Space Mono"', 'monospace'],
      },
      boxShadow: {
        'emerald-glow': '0 0 25px rgba(0, 240, 118, 0.25)',
        'emerald-glow-lg': '0 0 45px rgba(0, 240, 118, 0.35)',
        'gold-glow': '0 0 20px rgba(212, 175, 55, 0.25)',
        'card-glow': '0 8px 32px 0 rgba(0, 0, 0, 0.6), inset 0 0 0 1px rgba(0, 240, 118, 0.12)',
        'card-glow-active': '0 8px 32px 0 rgba(0, 240, 118, 0.15), inset 0 0 0 1px rgba(0, 240, 118, 0.4)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 12s linear infinite',
        'spin-reverse': 'spin-reverse 15s linear infinite',
        'radar-sweep': 'radarSweep 3s linear infinite',
        'laser-scan': 'laserScan 2.5s ease-in-out infinite',
        'float': 'float 4s ease-in-out infinite',
        'ekg': 'ekgWave 2s linear infinite',
      },
      keyframes: {
        'spin-reverse': {
          '0%': { transform: 'rotate(360deg)' },
          '100%': { transform: 'rotate(0deg)' },
        },
        radarSweep: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        laserScan: {
          '0%, 100%': { top: '5%', opacity: '0.8' },
          '50%': { top: '92%', opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      }
    },
  },
  plugins: [],
}
