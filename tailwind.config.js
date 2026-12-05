/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Brand palette
        ink: {
          DEFAULT: '#0A2540',
          deep: '#020A13',
          mid: '#041526',
          soft: '#0F3556',
        },
        accent: {
          DEFAULT: '#7FD1C9',
          bright: '#A8E7E1',
          dim: '#5FB8AF',
          deep: '#0B5A54',
        },
        cta: {
          DEFAULT: '#C63C44',
          bright: '#D1424A',
          deep: '#A32A32',
        },
        mist: '#F2F8F8',
      },
      fontFamily: {
        display: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['Manrope', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      boxShadow: {
        glow: '0 0 45px -12px rgba(127, 209, 201, 0.55)',
        'glow-red': '0 0 45px -12px rgba(198, 60, 68, 0.6)',
        card: '0 24px 60px -32px rgba(2, 10, 19, 0.55)',
        'card-dark': '0 24px 60px -32px rgba(0, 0, 0, 0.85)',
      },
      keyframes: {
        blink: {
          '0%, 49%': { opacity: '1' },
          '50%, 100%': { opacity: '0' },
        },
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 16px -6px rgba(127, 209, 201, 0.45)' },
          '50%': { boxShadow: '0 0 30px -4px rgba(127, 209, 201, 0.9)' },
        },
        'logo-draw': {
          '0%': { strokeDashoffset: '58' },
          '100%': { strokeDashoffset: '0' },
        },
        'logo-nodes': {
          '0%, 55%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'logo-in': {
          '0%': { opacity: '0', transform: 'translateY(-8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        blink: 'blink 1.1s steps(1, end) infinite',
        'pulse-glow': 'pulse-glow 3.4s ease-in-out infinite',
        'logo-draw': 'logo-draw 1.8s ease-out both',
        'logo-nodes': 'logo-nodes 1.5s ease-out both',
        'logo-in': 'logo-in 0.7s cubic-bezier(0.22, 1, 0.36, 1) both',
      },
    },
  },
  plugins: [],
};
