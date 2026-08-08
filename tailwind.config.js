/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Deep pitch green — the academy's primary identity
        pitch: {
          DEFAULT: '#006335',
          50: '#eaf5ef',
          100: '#cfe8da',
          200: '#9fd1b6',
          300: '#5eb185',
          400: '#1f8c5b',
          500: '#006335', // primary
          600: '#04502b',
          700: '#053f22',
          800: '#062f1a',
          900: '#04210f',
        },
        // Bright kinetic lime — energy / motion accent, used sparingly
        volt: {
          DEFAULT: '#7ee01f',
          light: '#a8f05a',
          deep: '#5cbc0f',
        },
        // Achievement gold
        medal: '#e0a63a',
        ink: '#08150e',
        mist: '#f3f8f5',
        chalk: '#ffffff',
      },
      fontFamily: {
        // Athletic, expanded grotesque for headlines
        display: ['Archivo', 'system-ui', 'sans-serif'],
        // Clean, humanist body
        body: ['Inter', 'system-ui', 'sans-serif'],
        // Utility / data
        mono: ['"Space Mono"', 'ui-monospace', 'monospace'],
      },
      letterSpacing: {
        tightest: '-0.045em',
      },
      keyframes: {
        'border-beam': {
          '100%': { 'offset-distance': '100%' },
        },
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(calc(-100% - var(--gap)))' },
        },
        orbit: {
          '0%': { transform: 'rotate(calc(var(--angle) * 1deg)) translateY(calc(var(--radius) * 1px)) rotate(calc(var(--angle) * -1deg))' },
          '100%': { transform: 'rotate(calc(var(--angle) * 1deg + 360deg)) translateY(calc(var(--radius) * 1px)) rotate(calc((var(--angle) * -1deg) - 360deg))' },
        },
        'spin-slow': {
          to: { transform: 'rotate(360deg)' },
        },
      },
      animation: {
        'border-beam': 'border-beam calc(var(--duration)*1s) infinite linear',
        marquee: 'marquee var(--duration, 40s) linear infinite',
        orbit: 'orbit calc(var(--duration)*1s) linear infinite',
        'spin-slow': 'spin-slow 24s linear infinite',
      },
    },
  },
  plugins: [],
}
