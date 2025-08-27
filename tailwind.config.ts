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
        // Professional Grayscale Palette
        'bg-main': '#ffffff',
        'bg-section': '#f8f9fa',
        'bg-card': '#ffffff',
        'bg-header': '#ffffff',
        'bg-dark': '#000000',
        'bg-dark-section': '#1a1a1a',
        
        // Text Colors
        'text-primary': '#000000',
        'text-secondary': '#4a5568',
        'text-muted': '#718096',
        'text-light': '#ffffff',
        
        // Professional Borders & Interactive
        'border-light': '#e2e8f0',
        'border-medium': '#cbd5e0',
        'border-dark': '#2d3748',
        'hover-bg': '#f7fafc',
        'hover-dark': '#2d3748',
  // Accent
  'accent': '#8b5cf6'
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in-up': 'fade-in-up 0.6s ease-out',
        'fade-in': 'fade-in 0.6s ease-out',
        'slide-in-right': 'slide-in-right 0.6s ease-out',
        'bounce-subtle': 'bounce-subtle 2s infinite',
      },
      keyframes: {
        'fade-in-up': {
          '0%': {
            opacity: '0',
            transform: 'translateY(20px)',
          },
          '100%': {
            opacity: '1',
            transform: 'translateY(0)',
          },
        },
        'fade-in': {
          '0%': {
            opacity: '0',
          },
          '100%': {
            opacity: '1',
          },
        },
        'slide-in-right': {
          '0%': {
            opacity: '0',
            transform: 'translateX(20px)',
          },
          '100%': {
            opacity: '1',
            transform: 'translateX(0)',
          },
        },
        'bounce-subtle': {
          '0%, 100%': {
            transform: 'translateY(0)',
          },
          '50%': {
            transform: 'translateY(-5px)',
          },
        },
      },
    },
  },
  plugins: [],
}
export default config