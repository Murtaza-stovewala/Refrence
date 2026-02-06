module.exports = {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        border: 'var(--color-border)',
        input: 'var(--color-input)',
        ring: 'var(--color-ring)',
        background: 'var(--color-background)',
        foreground: 'var(--color-foreground)',
        primary: {
          DEFAULT: 'var(--color-primary)', /* sage-green */
          foreground: 'var(--color-primary-foreground)' /* white */
        },
        secondary: {
          DEFAULT: 'var(--color-secondary)', /* light-sage */
          foreground: 'var(--color-secondary-foreground)' /* forest-green */
        },
        accent: {
          DEFAULT: 'var(--color-accent)', /* muted-lime */
          foreground: 'var(--color-accent-foreground)' /* forest-green */
        },
        destructive: {
          DEFAULT: 'var(--color-destructive)', /* soft-coral */
          foreground: 'var(--color-destructive-foreground)' /* white */
        },
        success: {
          DEFAULT: 'var(--color-success)', /* natural-green */
          foreground: 'var(--color-success-foreground)' /* white */
        },
        warning: {
          DEFAULT: 'var(--color-warning)', /* warm-amber */
          foreground: 'var(--color-warning-foreground)' /* forest-green */
        },
        error: {
          DEFAULT: 'var(--color-error)', /* soft-coral */
          foreground: 'var(--color-error-foreground)' /* white */
        },
        muted: {
          DEFAULT: 'var(--color-muted)', /* green-gray */
          foreground: 'var(--color-muted-foreground)' /* green-gray */
        },
        card: {
          DEFAULT: 'var(--color-card)', /* white */
          foreground: 'var(--color-card-foreground)' /* forest-green */
        },
        popover: {
          DEFAULT: 'var(--color-popover)', /* white */
          foreground: 'var(--color-popover-foreground)' /* forest-green */
        }
      },
      borderRadius: {
        sm: 'var(--radius-sm)', /* 8px */
        md: 'var(--radius-md)', /* 12px */
        lg: 'var(--radius-lg)', /* 16px */
        xl: 'var(--radius-xl)' /* 20px */
      },
      fontFamily: {
        heading: ['Crimson Text', 'serif'],
        body: ['Source Sans 3', 'sans-serif'],
        caption: ['IBM Plex Sans', 'sans-serif'],
        data: ['JetBrains Mono', 'monospace']
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem'
      },
      transitionDuration: {
        '250': '250ms',
        '400': '400ms'
      },
      transitionTimingFunction: {
        'ease-out': 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        'spring': 'cubic-bezier(0.34, 1.56, 0.64, 1)'
      },
      boxShadow: {
        'sage-sm': '0 1px 3px var(--shadow-sage)',
        'sage-md': '0 2px 6px var(--shadow-sage), 0 1px 3px var(--shadow-subtle)',
        'sage-lg': '0 4px 12px var(--shadow-sage), 0 2px 6px var(--shadow-subtle)',
        'sage-xl': '0 8px 24px var(--shadow-sage), 0 4px 12px var(--shadow-subtle)'
      },
      zIndex: {
        '90': '90',
        '100': '100',
        '200': '200',
        '300': '300'
      }
    }
  },
  plugins: [
    require('@tailwindcss/typography'),
    require('tailwindcss-animate')
  ]
}