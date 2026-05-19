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
        // Fon — espresso (chuqur iliq qora)
        bg: {
          DEFAULT: '#0F0907',
          raised: '#16100C',
          surface: '#1C1410',
          card: '#22180F',
          elevated: '#2D2118',
          hover: '#382B1F',
        },
        // Chiziq — iliq jigarrang
        line: {
          subtle: '#22180F',
          DEFAULT: '#4A3A2A',
          strong: '#6B5740',
          muted: '#7A6447',
        },
        // Matn — iliq parchment cream
        ink: {
          dim: '#8E7E64',
          muted: '#A8957A',
          base: '#C8B391',
          DEFAULT: '#D8C5A0',
          high: '#E5D5B6',
          paper: '#EDE2D0',
          bright: '#F2E8D6',
        },
        // Asosiy aksent — cognac (aged copper, whisky)
        flame: {
          DEFAULT: '#A56A3A',
          light: '#C9885A',
          deep: '#7A4D2A',
        },
        // Ikkilamchi — chuqur mox yashili (cognac bilan komplement)
        sea: {
          DEFAULT: '#4A5443',
        },
        // Functional
        success: '#7EA86F',
        warning: '#D4A437',
        error: '#C84A3F',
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
        'card': '0 8px 32px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(165, 106, 58, 0.05)',
        'card-hover': '0 20px 60px rgba(165, 106, 58, 0.14), 0 0 0 1px rgba(165, 106, 58, 0.30)',
        'flame': '0 0 40px rgba(165, 106, 58, 0.40)',
        'flame-lg': '0 0 80px rgba(165, 106, 58, 0.50)',
      },
      backgroundImage: {
        'flame-gradient': 'linear-gradient(135deg, #A56A3A 0%, #7A4D2A 100%)',
        'paper-fade': 'linear-gradient(180deg, #0F0907 0%, #1C1410 100%)',
        'grid-warm':
          'linear-gradient(to right, rgba(236, 229, 211, 0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(236, 229, 211, 0.03) 1px, transparent 1px)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'pulse-ring': {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(165, 106, 58, 0.55)' },
          '50%': { boxShadow: '0 0 0 12px rgba(165, 106, 58, 0)' },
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
        'spin-slow': 'spin 20s linear infinite',
      },
    },
  },
  plugins: [],
};

export default config;
