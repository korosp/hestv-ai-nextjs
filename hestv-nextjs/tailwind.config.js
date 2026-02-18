/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-syne)', 'sans-serif'],
        body:    ['var(--font-dm)',   'sans-serif'],
      },
      colors: {
        brand: { DEFAULT: '#a855f7', accent: '#e040fb', dark: '#450f7a' },
      },
      boxShadow: {
        'glow-sm': '0 0 16px rgba(168,85,247,.35)',
        'glow-md': '0 0 32px rgba(168,85,247,.5)',
      },
      animation: {
        'float':      'float 6s ease-in-out infinite',
        'pulse-dot':  'pulseDot 2s ease-in-out infinite',
        'bubble-in':  'bubbleIn .35s cubic-bezier(.16,1,.3,1)',
        'typing-dot': 'typingDot 1.4s ease-in-out infinite',
      },
      keyframes: {
        float:      { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-18px)' } },
        pulseDot:   { '0%,100%': { opacity: '1', transform: 'scale(1)' }, '50%': { opacity: '.6', transform: 'scale(.85)' } },
        bubbleIn:   { from: { opacity: '0', transform: 'scale(.92) translateY(8px)' }, to: { opacity: '1', transform: 'scale(1) translateY(0)' } },
        typingDot:  { '0%,60%,100%': { transform: 'translateY(0)', opacity: '.35' }, '30%': { transform: 'translateY(-6px)', opacity: '1' } },
      },
    },
  },
  plugins: [],
};
