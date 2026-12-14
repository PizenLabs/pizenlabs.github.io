/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],

  /**
   * Theme is a class on <html>, set before first paint by the bootstrap script
   * in index.html. src/lib/useTheme.ts owns it after mount.
   */
  darkMode: 'class',

  theme: {
    extend: {
      /**
       * Semantic color tokens. Each is an RGB channel triplet defined per theme
       * in src/index.css; `rgb(var(--token) / <alpha-value>)` lets Tailwind's
       * opacity modifiers compose. Never hardcode a color in a component.
       */
      colors: {
        base: 'rgb(var(--c-base) / <alpha-value>)',
        raise: 'rgb(var(--c-raise) / <alpha-value>)',
        sink: 'rgb(var(--c-sink) / <alpha-value>)',
        fg: 'rgb(var(--c-fg) / <alpha-value>)',
        'fg-2': 'rgb(var(--c-fg-2) / <alpha-value>)',
        muted: 'rgb(var(--c-muted) / <alpha-value>)',
        faint: 'rgb(var(--c-faint) / <alpha-value>)',
        accent: 'rgb(var(--c-accent) / <alpha-value>)',
        'accent-2': 'rgb(var(--c-accent-2) / <alpha-value>)',
        leaf: 'rgb(var(--c-leaf) / <alpha-value>)',
        sage: 'rgb(var(--c-sage) / <alpha-value>)',
        'sage-soft': 'rgb(var(--c-sage-soft) / <alpha-value>)',
        band: 'rgb(var(--c-band) / <alpha-value>)',
        'band-fg': 'rgb(var(--c-band-fg) / <alpha-value>)',
        'band-muted': 'rgb(var(--c-band-muted) / <alpha-value>)',
        'band-accent': 'rgb(var(--c-band-accent) / <alpha-value>)',
        signal: 'rgb(var(--c-signal) / <alpha-value>)',
      },
      fontFamily: {
        display: ['Instrument Serif', 'Iowan Old Style', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};
