import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: ['class'],
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    // ─── Container ──────────────────────────────────────────────────────────
    container: {
      center: true,
      padding: {
        DEFAULT: '1.5rem',
        sm: '2rem',
        md: '3rem',
        lg: '4rem',
      },
      screens: {
        xl: '1280px',
        '2xl': '1440px',
      },
    },
    // ─── Breakpoints ────────────────────────────────────────────────────────
    screens: {
      xs: '375px',
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1440px',
      '3xl': '1920px',
    },
    extend: {
      // ─── Brand Colors ──────────────────────────────────────────────────
      colors: {
        // shadcn semantic tokens (mapped to CSS vars)
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        // Tekmorise brand tokens (direct hex — for non-component use)
        brand: {
          300: '#A89FF8',
          400: '#7B6FF8',
          500: '#5B4FE8',
          600: '#4B3FD8',
        },
        teal: {
          400: '#33DDD3',
          500: '#00D4C8',
          600: '#00AFA5',
        },
        // Neutral scale
        neutral: {
          0: '#FFFFFF',
          50: '#FAFAFF',
          100: '#F4F4FC',
          150: '#EEEEF8',
          200: '#C4C4D8',
          300: '#9B9BC0',
          400: '#6B6B9A',
          500: '#3D3D60',
          600: '#2A2A47',
          700: '#1E1E35',
          800: '#16162A',
          850: '#11111F',
          900: '#0D0D1A',
          950: '#06060F',
        },
        // Channel identity colors
        channel: {
          sms: '#5B4FE8',
          whatsapp: '#25D366',
          voice: '#F59E0B',
          email: '#3B82F6',
          push: '#EF4444',
          chat: '#00D4C8',
          rcs: '#8B5CF6',
        },
      },
      // ─── Typography ────────────────────────────────────────────────────
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      fontSize: {
        xs: ['0.75rem', { lineHeight: '1.5', letterSpacing: '0.02em' }],
        sm: ['0.875rem', { lineHeight: '1.5', letterSpacing: '0.01em' }],
        base: ['1rem', { lineHeight: '1.6', letterSpacing: '0' }],
        lg: ['1.125rem', { lineHeight: '1.6', letterSpacing: '-0.01em' }],
        xl: ['1.25rem', { lineHeight: '1.5', letterSpacing: '-0.01em' }],
        '2xl': ['1.5rem', { lineHeight: '1.4', letterSpacing: '-0.02em' }],
        '3xl': ['1.875rem', { lineHeight: '1.3', letterSpacing: '-0.02em' }],
        '4xl': ['2.25rem', { lineHeight: '1.2', letterSpacing: '-0.03em' }],
        '5xl': ['3rem', { lineHeight: '1.1', letterSpacing: '-0.03em' }],
        '6xl': ['3.75rem', { lineHeight: '1.05', letterSpacing: '-0.04em' }],
        '7xl': ['4.5rem', { lineHeight: '1', letterSpacing: '-0.04em' }],
        '8xl': ['6rem', { lineHeight: '0.95', letterSpacing: '-0.05em' }],
      },
      fontWeight: {
        normal: '400',
        medium: '500',
        semibold: '600',
        bold: '700',
        extrabold: '800',
        black: '900',
      },
      // ─── Spacing (8pt grid) ────────────────────────────────────────────
      spacing: {
        0.5: '2px',
        1: '4px',
        2: '8px',
        3: '12px',
        4: '16px',
        5: '20px',
        6: '24px',
        7: '28px',
        8: '32px',
        10: '40px',
        12: '48px',
        14: '56px',
        16: '64px',
        18: '72px',
        20: '80px',
        24: '96px',
        28: '112px',
        30: '120px',
        32: '128px',
        36: '144px',
        40: '160px',
        48: '192px',
        56: '224px',
        64: '256px',
      },
      // ─── Border Radius ─────────────────────────────────────────────────
      borderRadius: {
        none: '0px',
        xs: '2px',
        sm: '4px',
        md: '8px',
        lg: 'var(--radius)',
        xl: '16px',
        '2xl': '20px',
        '3xl': '24px',
        '4xl': '32px',
        full: '9999px',
      },
      // ─── Box Shadows ───────────────────────────────────────────────────
      boxShadow: {
        xs: '0 1px 2px rgba(0,0,0,0.05)',
        sm: '0 1px 3px rgba(0,0,0,0.1), 0 1px 2px rgba(0,0,0,0.06)',
        md: '0 4px 6px rgba(0,0,0,0.07), 0 2px 4px rgba(0,0,0,0.06)',
        lg: '0 10px 15px rgba(0,0,0,0.1), 0 4px 6px rgba(0,0,0,0.05)',
        xl: '0 20px 25px rgba(0,0,0,0.1), 0 10px 10px rgba(0,0,0,0.04)',
        '2xl': '0 25px 50px rgba(0,0,0,0.25)',
        'glow-brand': '0 0 0 1px rgba(91,79,232,0.3), 0 8px 32px rgba(91,79,232,0.25)',
        'glow-brand-lg': '0 0 0 1px rgba(91,79,232,0.4), 0 16px 64px rgba(91,79,232,0.35)',
        'glow-accent': '0 0 0 1px rgba(0,212,200,0.25), 0 8px 32px rgba(0,212,200,0.20)',
        'card-hover': '0 20px 40px rgba(0,0,0,0.15), 0 0 0 1px rgba(91,79,232,0.1)',
        focus: '0 0 0 3px rgba(91,79,232,0.4)',
        'focus-error': '0 0 0 3px rgba(239,68,68,0.4)',
      },
      // ─── Animation Durations ───────────────────────────────────────────
      transitionDuration: {
        75: '75ms',
        150: '150ms',
        200: '200ms',
        250: '250ms',
        300: '300ms',
        400: '400ms',
        500: '500ms',
        600: '600ms',
        800: '800ms',
        1000: '1000ms',
        1500: '1500ms',
      },
      // ─── Keyframes ─────────────────────────────────────────────────────
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        'fade-in-up': {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'gradient-border-rotate': {
          '0%': { '--gradient-angle': '0deg' },
          '100%': { '--gradient-angle': '360deg' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '0.35' },
          '50%': { opacity: '0.55' },
        },
        spin: {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.35s ease-out',
        'accordion-up': 'accordion-up 0.35s ease-out',
        shimmer: 'shimmer 1.5s infinite linear',
        'fade-in': 'fade-in 0.4s ease-out',
        'fade-in-up': 'fade-in-up 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
        marquee: 'marquee 30s linear infinite',
        float: 'float 4s ease-in-out infinite',
        'float-a': 'float 4s ease-in-out 0s infinite',
        'float-b': 'float 4s ease-in-out 0.9s infinite',
        'float-c': 'float 4s ease-in-out 1.8s infinite',
        'float-d': 'float 4s ease-in-out 2.7s infinite',
        'pulse-glow': 'pulse-glow 3s ease-in-out infinite',
        spin: 'spin 1s linear infinite',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
}

export default config
