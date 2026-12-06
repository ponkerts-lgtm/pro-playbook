/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        canvas: 'rgb(var(--surface-canvas-rgb) / <alpha-value>)',
        panel: 'rgb(var(--surface-panel-rgb) / <alpha-value>)',
        subtle: 'rgb(var(--surface-subtle-rgb) / <alpha-value>)',
        active: 'rgb(var(--surface-active-rgb) / <alpha-value>)',
        ink: {
          DEFAULT: 'rgb(var(--ink-primary-rgb) / <alpha-value>)',
          secondary: 'rgb(var(--ink-secondary-rgb) / <alpha-value>)',
          muted: 'rgb(var(--ink-muted-rgb) / <alpha-value>)',
        },
        hairline: 'var(--border-subtle)',
        strong: 'var(--border-strong)',
        accent: {
          DEFAULT: 'rgb(var(--accent-rgb) / <alpha-value>)',
          hover: 'rgb(var(--accent-hover-rgb) / <alpha-value>)',
          ink: 'rgb(var(--accent-ink-rgb) / <alpha-value>)',
          soft: 'var(--accent-soft)',
          softHover: 'var(--accent-soft-hover)',
        },
        defense: {
          DEFAULT: 'rgb(var(--defense-rgb) / <alpha-value>)',
          ink: 'rgb(var(--defense-ink-rgb) / <alpha-value>)',
          soft: 'var(--defense-soft)',
          softHover: 'var(--defense-soft-hover)',
        },
        success: {
          DEFAULT: 'rgb(var(--success-rgb) / <alpha-value>)',
          soft: 'var(--success-soft)',
        },
      },
      boxShadow: {
        floating: 'var(--shadow-floating)',
        panel: 'var(--shadow-panel)',
        'card-hover': 'var(--shadow-card-hover)',
        cta: 'var(--shadow-cta)',
        'cta-hover': 'var(--shadow-cta-hover)',
        board: 'var(--shadow-board)',
        'board-live': 'var(--shadow-board-live)',
      },
    },
  },
  plugins: [],
};
