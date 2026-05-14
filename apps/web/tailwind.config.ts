import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx,mdx}'],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '1.25rem',
        md: '2rem',
        lg: '2.5rem',
      },
      screens: {
        '2xl': '1400px',
      },
    },
    extend: {
      colors: {
        // Background (warm dark, extracted from HTML)
        bg: {
          DEFAULT: '#100E0B',
          raised: '#14110D',
          surface: '#1A1510',
          card: '#1B1712',
          elevated: '#221D17',
          hover: '#2B2520',
        },
        // Border
        line: {
          subtle: '#221D17',
          DEFAULT: '#3D362E',
          strong: '#5A4F3F',
          muted: '#5F5749',
        },
        // Text (cream gradient)
        ink: {
          dim: '#8D8170',
          muted: '#A19686',
          base: '#C4B591',
          DEFAULT: '#D8CCB0',
          high: '#E8DFC8',
          paper: '#ECE5D3',
          bright: '#F2EAD6',
        },
        // Accent (warm orange-red — signature)
        flame: {
          DEFAULT: '#FF5A35',
          light: '#FF8666',
          deep: '#D43F1D',
        },
        // Subtle secondary
        sea: {
          DEFAULT: '#2D5470',
        },
        // Functional
        success: '#7EA86F',
        warning: '#D4A437',
        error: '#D43F1D',
      },
      fontFamily: {
        serif: [
          'var(--font-serif)',
          'Instrument Serif',
          'Cormorant Garamond',
          'Georgia',
          'serif',
        ],
        sans: [
          'var(--font-sans)',
          'Inter Tight',
          'Söhne',
          '-apple-system',
          'BlinkMacSystemFont',
          'sans-serif',
        ],
        mono: [
          'var(--font-mono)',
          'JetBrains Mono',
          'IBM Plex Mono',
          'ui-monospace',
          'monospace',
        ],
      },
      fontSize: {
        'display-xl': ['clamp(56px, 10vw, 144px)', { lineHeight: '0.92', letterSpacing: '-0.04em' }],
        'display-lg': ['clamp(48px, 8vw, 112px)', { lineHeight: '0.95', letterSpacing: '-0.03em' }],
        'display':    ['clamp(40px, 6vw, 88px)',  { lineHeight: '0.98', letterSpacing: '-0.025em' }],
        'h1':         ['clamp(36px, 5vw, 64px)',  { lineHeight: '1.05', letterSpacing: '-0.02em' }],
        'h2':         ['clamp(28px, 4vw, 48px)',  { lineHeight: '1.1',  letterSpacing: '-0.015em' }],
        'h3':         ['clamp(24px, 3vw, 36px)',  { lineHeight: '1.15', letterSpacing: '-0.01em' }],
        'h4':         ['22px', { lineHeight: '1.25', letterSpacing: '-0.005em' }],
        'eyebrow':    ['12px', { lineHeight: '1.4', letterSpacing: '0.14em' }],
      },
      borderRadius: {
        '4xl': '32px',
      },
      boxShadow: {
        'card': '0 8px 32px rgba(0, 0, 0, 0.4), 0 0 0 1px rgba(255, 234, 200, 0.04)',
        'card-hover': '0 20px 60px rgba(255, 90, 53, 0.10), 0 0 0 1px rgba(255, 90, 53, 0.25)',
        'flame': '0 0 40px rgba(255, 90, 53, 0.35)',
        'flame-lg': '0 0 80px rgba(255, 90, 53, 0.45)',
      },
      backgroundImage: {
        'flame-gradient': 'linear-gradient(135deg, #FF5A35 0%, #D43F1D 100%)',
        'paper-fade': 'linear-gradient(180deg, #100E0B 0%, #1A1510 100%)',
        'grid-warm':
          'linear-gradient(to right, rgba(236, 229, 211, 0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(236, 229, 211, 0.03) 1px, transparent 1px)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'pulse-ring': {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(255, 90, 53, 0.55)' },
          '50%': { boxShadow: '0 0 0 12px rgba(255, 90, 53, 0)' },
        },
        'marquee': {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'orb-float': {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '33%': { transform: 'translate(20px, -20px) scale(1.05)' },
          '66%': { transform: 'translate(-15px, 15px) scale(0.97)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.6s cubic-bezier(0.25, 1, 0.5, 1) forwards',
        'pulse-ring': 'pulse-ring 2.5s ease-in-out infinite',
        'marquee': 'marquee 30s linear infinite',
        'orb-float': 'orb-float 20s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;
