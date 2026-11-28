/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      /* ========================================================================
         SmartHire visual system — "Signal".
         Midnight ink, a cool mist canvas, one electric teal action colour and
         an indigo companion. Quiet surfaces, soft light, precise records.
         Legacy token names stay intact so every screen inherits the system.
         ======================================================================== */
      colors: {
        /* ---------- Neutral surfaces ---------- */
        'c-bg': '#F2F5F9',
        'c-surface': '#FFFFFF',
        'c-surface-sunken': '#E9EFF6',
        'c-surface-raised': '#FFFFFF',
        'c-border': '#DCE4EE',
        'c-border-strong': '#C3CFDD',
        'c-text': '#0B1424',
        'c-text-muted': '#56657B',
        'c-text-subtle': '#8A98AC',
        'c-overlay': 'rgba(7, 14, 26, 0.58)',
        'c-scrim': 'rgba(7, 14, 26, 0.34)',

        /* on-surface aliases */
        'on-surface': '#0B1424',
        'on-surface-variant': '#56657B',

        /* ---------- Primary (signal teal) ---------- */
        'c-primary-50': '#E7FAF5',
        'c-primary-100': '#C6F4EA',
        'c-primary-200': '#91E9D9',
        'c-primary-300': '#56D8C2',
        'c-primary-400': '#26C2AB',
        'c-primary-500': '#0EA893',
        'c-primary-600': '#0A8A79',
        'c-primary-700': '#0B6E62',
        'c-primary-800': '#0D584F',
        'c-primary-900': '#0F4942',
        'c-primary-950': '#042A26',

        'on-primary': '#FFFFFF',

        /* ---------- Accent (orbit indigo) ---------- */
        'c-accent-50': '#EEF1FF',
        'c-accent-100': '#E1E6FF',
        'c-accent-200': '#C9D2FE',
        'c-accent-300': '#A7B5FC',
        'c-accent-400': '#8592F8',
        'c-accent-500': '#6366F1',
        'c-accent-600': '#4F46E5',
        'c-accent-700': '#4338CA',
        'c-accent-800': '#3730A3',

        /* ---------- Semantic: success ---------- */
        'success-50': '#E9F9F0',
        'success-100': '#D1F2E0',
        'success-200': '#A5E5C4',
        'success-500': '#12A05F',
        'success-600': '#0C7E4A',
        'success-700': '#0A653D',
        'success-800': '#084F31',

        'on-success': '#FFFFFF',

        /* ---------- Semantic: warning ---------- */
        'warning-50': '#FFF8E6',
        'warning-100': '#FFEFC4',
        'warning-200': '#FFDE8A',
        'warning-500': '#D9950F',
        'warning-600': '#B47707',
        'warning-700': '#8F5C02',
        'warning-800': '#6E4700',

        'on-warning': '#FFFFFF',

        /* ---------- Semantic: danger ---------- */
        'danger-50': '#FDECEF',
        'danger-100': '#FBD9DF',
        'danger-200': '#F5B3BF',
        'danger-500': '#D93A4E',
        'danger-600': '#B52338',
        'danger-700': '#921A2B',
        'danger-800': '#701420',

        'on-danger': '#FFFFFF',

        /* ---------- Semantic: info ---------- */
        'info-50': '#E9F4FF',
        'info-100': '#D4E9FF',
        'info-200': '#A8D2FF',
        'info-500': '#2F7FC9',
        'info-600': '#1D62A8',
        'info-700': '#174C85',
        'info-800': '#123C69',

        'on-info': '#FFFFFF',

        /* ---------- Natural aliases ---------- */
        surface: '#FFFFFF',
        'surface-sunken': '#E9EFF6',
        background: '#F2F5F9',
        border: '#DCE4EE',
        primary: '#0B1424',
        secondary: '#0EA893',
      },

      /* ---------- Typography ---------- */
      fontFamily: {
        sans: ['system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
        display: ['Bricolage Grotesque', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        serif: ['Newsreader', 'Georgia', 'Cambria', 'Times New Roman', 'serif'],
        mono: ['IBM Plex Mono', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', 'monospace'],
      },
      fontSize: {
        'display-xl': ['80px', { lineHeight: '0.94', fontWeight: '600', letterSpacing: '-0.05em' }],
        display: ['54px', { lineHeight: '0.98', fontWeight: '600', letterSpacing: '-0.045em' }],
        'headline-lg': ['34px', { lineHeight: '1.12', fontWeight: '600', letterSpacing: '-0.035em' }],
        'headline-md': ['25px', { lineHeight: '1.2', fontWeight: '600', letterSpacing: '-0.025em' }],
        'headline-sm': ['20px', { lineHeight: '1.3', fontWeight: '600', letterSpacing: '-0.015em' }],
        'body-lg': ['18px', { lineHeight: '30px', fontWeight: '400' }],
        'body-md': ['15px', { lineHeight: '24px', fontWeight: '400' }],
        'body-sm': ['14px', { lineHeight: '21px', fontWeight: '400' }],
        'body-strong': ['15px', { lineHeight: '24px', fontWeight: '600' }],
        'label-md': ['13px', { lineHeight: '18px', fontWeight: '600', letterSpacing: '0.005em' }],
        caption: ['12px', { lineHeight: '17px', fontWeight: '400', letterSpacing: '0.005em' }],
        overline: ['11px', { lineHeight: '16px', fontWeight: '600', letterSpacing: '0.08em' }],
        'code-sm': ['12px', { lineHeight: '17px', fontWeight: '400' }],
      },
      letterSpacing: {
        tightest: '-0.05em',
      },

      /* ---------- Spacing ---------- */
      spacing: {
        'space-xs': '0.25rem',
        'space-sm': '0.5rem',
        'space-md': '0.75rem',
        'space-lg': '1rem',
        'space-xl': '1.5rem',
        'space-2xl': '2rem',
        'space-3xl': '3rem',
        gutter: '1.75rem',
        'gutter-mobile': '1rem',
        topbar: '4.75rem',
        sidebar: '17rem',
        'sidebar-rail': '5rem',
      },

      maxWidth: {
        content: '84rem',
        prose: '68ch',
        narrow: '48rem',
      },

      borderRadius: {
        sm: '0.5rem',
        DEFAULT: '0.875rem',
        md: '1rem',
        lg: '1.25rem',
        xl: '1.5rem',
        '2xl': '1.75rem',
        '3xl': '2rem',
        full: '9999px',
      },

      boxShadow: {
        resting: '0 1px 2px rgba(11, 20, 36, 0.04), 0 14px 34px -26px rgba(11, 20, 36, 0.35)',
        hover: '0 2px 6px rgba(11, 20, 36, 0.06), 0 24px 48px -28px rgba(11, 20, 36, 0.40)',
        raised: '0 32px 64px -32px rgba(11, 20, 36, 0.45)',
        modal: '0 40px 90px -28px rgba(7, 14, 26, 0.50)',
        inset: 'inset 0 1px 0 rgba(255, 255, 255, 0.16)',
        glow: '0 18px 40px -18px rgba(14, 168, 147, 0.55)',
        'glow-sm': '0 10px 24px -14px rgba(14, 168, 147, 0.45)',
        pop: '0 18px 40px -18px rgba(14, 168, 147, 0.45)',
        'pop-sm': '0 10px 24px -14px rgba(14, 168, 147, 0.40)',
      },

      transitionDuration: {
        fast: '140ms',
        normal: '220ms',
        slow: '360ms',
      },

      zIndex: {
        sticky: '10',
        dropdown: '20',
        drawer: '30',
        scrim: '40',
        dialog: '50',
        toast: '60',
      },

      keyframes: {
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        'zoom-in': {
          from: { opacity: '0', transform: 'scale(0.97)' },
          to: { opacity: '1', transform: 'scale(1)' },
        },
        'slide-in-right': {
          from: { opacity: '0', transform: 'translateX(1rem)' },
          to: { opacity: '1', transform: 'translateX(0)' },
        },
        'slide-in-left': {
          from: { opacity: '0', transform: 'translateX(-100%)' },
          to: { opacity: '1', transform: 'translateX(0)' },
        },
        'slide-in-up': {
          from: { opacity: '0', transform: 'translateY(1rem)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        rise: {
          from: { opacity: '0', transform: 'translateY(18px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '0.55' },
          '50%': { opacity: '1' },
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        },
        aurora: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0) scale(1)' },
          '50%': { transform: 'translate3d(2%, -3%, 0) scale(1.06)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 220ms cubic-bezier(.2,0,.2,1) forwards',
        'zoom-in': 'zoom-in 220ms cubic-bezier(.2,0,.2,1) forwards',
        'slide-in-right': 'slide-in-right 220ms cubic-bezier(.2,0,.2,1) forwards',
        'slide-in-left': 'slide-in-left 280ms cubic-bezier(.2,0,.2,1) forwards',
        'slide-in-up': 'slide-in-up 280ms cubic-bezier(.2,0,.2,1) forwards',
        rise: 'rise 620ms cubic-bezier(.16,1,.3,1) both',
        marquee: 'marquee 32s linear infinite',
        float: 'float 6s ease-in-out infinite',
        'pulse-soft': 'pulse-soft 2.8s ease-in-out infinite',
        aurora: 'aurora 16s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
