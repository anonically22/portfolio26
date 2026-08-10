/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        background: 'var(--background)',
        surface: {
          DEFAULT: 'var(--surface)',
          alt: 'var(--surface-alt)',
        },
        text: {
          primary: 'var(--text-primary)',
          secondary: 'var(--text-secondary)',
          muted: 'var(--text-muted)',
        },
        border: 'var(--border)',
        accent: {
          DEFAULT: 'var(--accent-primary)',
          sage: 'var(--color-sage-200)',
          sageLight: 'var(--color-sage-100)',
          sageSoft: 'var(--color-sage-50)',
          slate: 'var(--color-slate-200)',
          slateLight: 'var(--color-slate-100)',
          slateSoft: 'var(--color-slate-50)',
        },
        success: 'var(--color-success)',
        warning: 'var(--color-warning)',
        error: 'var(--color-error)',
        info: 'var(--color-info)',
        // Frosted Fern palette — named tokens for direct use
        fern: {
          dark:  '#748469',
          sage:  '#ABB290',
          mist:  '#AAC1B1',
          peach: '#F9EAD7',
          cream: '#F6F6EE',
        },
      },
      fontFamily: {
        sans: ['var(--font-body)'],
        display: ['var(--font-display)'],
        mono: ['var(--font-mono)'],
      },
      spacing: {
        'xs': 'var(--spacing-xs)',
        'sm': 'var(--spacing-sm)',
        'md': 'var(--spacing-md)',
        'lg': 'var(--spacing-lg)',
        'xl': 'var(--spacing-xl)',
      },
      borderRadius: {
        'none': 'var(--radius-none)',
        'sm': 'var(--radius-sm)',
        'md': 'var(--radius-md)',
        'lg': 'var(--radius-lg)',
        'xl': 'var(--radius-xl)',
        'full': 'var(--radius-full)',
      },
      boxShadow: {
        'none': 'var(--shadow-none)',
        'sm': 'var(--shadow-sm)',
        'md': 'var(--shadow-md)',
        'lg': 'var(--shadow-lg)',
      },
      fontSize: {
        'display': ['76px', { lineHeight: '91px', letterSpacing: '-4.536px', fontWeight: '300' }],
        'headline-lg': ['53px', { lineHeight: '64px', letterSpacing: '0px', fontWeight: '300' }],
        'headline-md': ['37px', { lineHeight: '44px', letterSpacing: '0px', fontWeight: '300' }],
        'headline-sm': ['26px', { lineHeight: '31px', letterSpacing: '0px', fontWeight: '300' }],
        'body-lg': ['18px', { lineHeight: '27px', letterSpacing: '-0.72px', fontWeight: '300' }],
        'body-md': ['16px', { lineHeight: '24px', letterSpacing: '0px', fontWeight: '300' }],
        'body-sm': ['14px', { lineHeight: '20px', letterSpacing: '0px', fontWeight: '300' }],
        'label-lg': ['16px', { lineHeight: '24px', letterSpacing: '0px', fontWeight: '400' }],
        'label-md': ['14px', { lineHeight: '20px', letterSpacing: '0px', fontWeight: '400' }],
        'label-sm': ['12px', { lineHeight: '16px', letterSpacing: '0px', fontWeight: '400' }],
        'caption': ['12px', { lineHeight: '16px', letterSpacing: '0px', fontWeight: '300' }],
      }
    },
  },
  plugins: [],
};
