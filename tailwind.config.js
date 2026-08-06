/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        background: 'var(--color-bg, #0b0b0c)',
        foreground: 'var(--color-fg, #f4f4f5)',
        muted: 'var(--color-muted, #71717a)',
        accent: 'var(--color-accent, #a1a1aa)',
        border: 'var(--color-border, #27272a)',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Newsreader', 'serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
};
