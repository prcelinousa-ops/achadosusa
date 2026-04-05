import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        accent: '#4DA6FF',
        'accent-dim': '#2D8FE8',
        'glass-bg': 'rgba(255,255,255,0.08)',
        'glass-border': 'rgba(255,255,255,0.15)',
      },
      backdropBlur: {
        glass: '20px',
      },
      borderRadius: {
        glass: '20px',
        'glass-lg': '28px',
      },
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', 'SF Pro Display', 'Segoe UI', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease forwards',
        'slide-up': 'slideUp 0.4s ease forwards',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(77,166,255,0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(77,166,255,0.6)' },
        },
      },
    },
  },
  plugins: [],
}

export default config
