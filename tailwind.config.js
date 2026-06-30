/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        'bg-main': '#0B0F19',
        'bg-secondary': '#111827',
        'bg-card': '#0E1422',
        'green-neon': '#B7FF1A',
        'red-neon': '#FF1E2D',
        'steel': '#BFC7D5',
      },
      fontFamily: {
        display: ['Orbitron', 'sans-serif'],
        body: ['Rajdhani', 'sans-serif'],
      },
      boxShadow: {
        'glow-green': '0 0 22px rgba(183,255,26,.55)',
        'glow-green-lg': '0 0 38px rgba(183,255,26,.55)',
        'glow-red': '0 0 22px rgba(255,30,45,.5)',
        'glow-red-lg': '0 0 38px rgba(255,30,45,.5)',
      },
      keyframes: {
        floatGlow: {
          '0%, 100%': { transform: 'translate(0,0)' },
          '50%': { transform: 'translate(30px,-20px)' },
        },
        pulseDot: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0.3 },
        },
        spinSlow: {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
        spinSlowReverse: {
          from: { transform: 'rotate(360deg)' },
          to: { transform: 'rotate(0deg)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        floatGlow: 'floatGlow 9s ease-in-out infinite',
        floatGlowSlow: 'floatGlow 11s ease-in-out infinite reverse',
        pulseDot: 'pulseDot 1.6s infinite',
        spinSlow: 'spinSlow 22s linear infinite',
        spinSlowReverse: 'spinSlowReverse 30s linear infinite',
        shimmer: 'shimmer 2.8s linear infinite',
      },
    },
  },
  plugins: [],
}
