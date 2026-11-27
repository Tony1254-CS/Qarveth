/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['Instrument Serif', 'Georgia', 'serif'],
        sans: ['Hanken Grotesk', 'system-ui', 'sans-serif'],
        mono: ['Geist Mono', 'ui-monospace', 'monospace'],
      },
      colors: {
        qarveth: {
          dark: '#0A0A0B',
          darker: '#050506',
          ivory: '#F5F0E8',
          gold: '#D4A843',
          goldLight: '#E8C56D',
          goldDark: '#B89030',
          charcoal: '#1A1A1C',
          slate: '#2A2A2E',
          border: 'rgba(245, 240, 232, 0.12)',
          borderLight: 'rgba(245, 240, 232, 0.2)',
        }
      },
      animation: {
        'fade-in': 'fadeIn 0.8s cubic-bezier(0.2, 0.7, 0.1, 1) forwards',
        'slide-up': 'slideUp 1s cubic-bezier(0.2, 0.7, 0.1, 1) forwards',
        'slide-down': 'slideDown 1s cubic-bezier(0.2, 0.7, 0.1, 1) forwards',
        'scale-in': 'scaleIn 0.6s cubic-bezier(0.2, 0.7, 0.1, 1) forwards',
        'float': 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'rotate-slow': 'rotateSlow 20s linear infinite',
        'shimmer': 'shimmer 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideDown: {
          '0%': { opacity: '0', transform: 'translateY(-40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-20px) rotate(2deg)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(212, 168, 67, 0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(212, 168, 67, 0.6), 0 0 60px rgba(212, 168, 67, 0.4)' },
        },
        rotateSlow: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
}