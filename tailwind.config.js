/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        romance: {
          black: '#0a0a0a',
          card: '#111111',
          red: '#dc2626',
          redDark: '#b91c1c',
          rose: '#f43f5e',
          pink: '#fbcfe8',
          gold: '#fbbf24',
          white: '#ffffff',
          muted: '#71717a',
        },
      },
      fontFamily: {
        romance: ['"Playfair Display"', 'serif'],
        sans: ['"Inter"', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'heart-beat': 'heart-beat 1.5s ease-in-out infinite',
        'shake': 'shake 0.5s ease-in-out',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'heart-beat': {
          '0%': { transform: 'scale(1)' },
          '10%': { transform: 'scale(1.3)' },
          '20%': { transform: 'scale(1)' },
          '30%': { transform: 'scale(1.3)' },
          '40%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1)' },
        },
        shake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '20%': { transform: 'translateX(-4px)' },
          '40%': { transform: 'translateX(4px)' },
          '60%': { transform: 'translateX(-4px)' },
          '80%': { transform: 'translateX(4px)' },
        },
      },
    },
  },
  plugins: [],
}
