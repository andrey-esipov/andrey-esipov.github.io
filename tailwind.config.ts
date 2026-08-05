import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
      },
      colors: {
        bg: 'rgb(var(--bg) / <alpha-value>)',
        surface: 'rgb(var(--surface) / <alpha-value>)',
        'surface-2': 'rgb(var(--surface-2) / <alpha-value>)',
        ink: 'rgb(var(--ink) / <alpha-value>)',
        'ink-soft': 'rgb(var(--ink-soft) / <alpha-value>)',
        accent: 'rgb(var(--accent) / <alpha-value>)',
        'accent-ink': 'rgb(var(--accent-ink) / <alpha-value>)',
        'on-accent': 'rgb(var(--on-accent) / <alpha-value>)',
        sage: 'rgb(var(--sage) / <alpha-value>)',
        sky: 'rgb(var(--sky) / <alpha-value>)',
        blush: 'rgb(var(--blush) / <alpha-value>)',
        butter: 'rgb(var(--butter) / <alpha-value>)',
        hairline: 'rgb(var(--hairline) / <alpha-value>)',
      },
      borderRadius: {
        card: '28px',
        pill: '999px',
      },
      boxShadow: {
        card: '0 1px 2px rgb(var(--shadow-rgb) / 0.04), 0 8px 24px rgb(var(--shadow-rgb) / 0.06)',
        'card-hover': '0 2px 4px rgb(var(--shadow-rgb) / 0.05), 0 14px 32px rgb(var(--shadow-rgb) / 0.10)',
        pill: '0 1px 2px rgb(var(--shadow-rgb) / 0.06)',
        floating: '0 2px 6px rgb(var(--shadow-rgb) / 0.10), 0 10px 28px rgb(var(--shadow-rgb) / 0.14)',
        lifted:
          '0 1px 2px rgb(var(--shadow-rgb) / 0.05), 0 12px 28px rgb(var(--shadow-rgb) / 0.10), 0 32px 64px rgb(var(--shadow-rgb) / 0.08)',
        inset: 'inset 0 1px 0 rgb(255 255 255 / 0.55)',
      },
      letterSpacing: {
        'tight-display': '-0.02em',
        'tighter-display': '-0.035em',
        'tight-card': '-0.01em',
        eyebrow: '0.08em',
        wide: '0.14em',
      },
      /**
       * Fluid display scale. Every hero and section title across the three
       * variants pulls from these so type stays in the same family of sizes
       * no matter which layout wins.
       */
      fontSize: {
        eyebrow: ['10px', { lineHeight: '1', letterSpacing: '0.08em', fontWeight: '600' }],
        /*
         * Bento tiles tempt you into 12px body copy because it always fits.
         * It also makes the site unreadable to anyone over forty. These three
         * are the only sizes sentences are allowed to use; the row heights in
         * Site.tsx are sized around them rather than the other way round.
         */
        lede: ['16px', { lineHeight: '1.5', letterSpacing: '-0.01em' }],
        body: ['15px', { lineHeight: '1.5', letterSpacing: '-0.01em' }],
        'body-sm': ['13.5px', { lineHeight: '1.45', letterSpacing: '-0.005em' }],
        'display-sm': ['clamp(28px, 3.4vw, 40px)', { lineHeight: '1.08', letterSpacing: '-0.02em' }],
        'display-md': ['clamp(36px, 5.2vw, 64px)', { lineHeight: '1.04', letterSpacing: '-0.025em' }],
        'display-lg': ['clamp(48px, 8vw, 104px)', { lineHeight: '0.98', letterSpacing: '-0.03em' }],
        'display-xl': ['clamp(60px, 12vw, 168px)', { lineHeight: '0.92', letterSpacing: '-0.035em' }],
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(.2, .7, .3, 1)',
        expo: 'cubic-bezier(.16, 1, .3, 1)',
        exit: 'cubic-bezier(.4, 0, 1, 1)',
      },
      transitionDuration: {
        250: '250ms',
        400: '400ms',
        600: '600ms',
        800: '800ms',
      },
      keyframes: {
        'reveal-up': {
          from: { opacity: '0', transform: 'translateY(18px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'reveal-blur': {
          from: { opacity: '0', filter: 'blur(10px)', transform: 'translateY(14px)' },
          to: { opacity: '1', filter: 'blur(0)', transform: 'translateY(0)' },
        },
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        shimmer: {
          from: { backgroundPosition: '200% 0' },
          to: { backgroundPosition: '-200% 0' },
        },
        breathe: {
          '0%, 100%': { transform: 'scale(1)', opacity: '0.55' },
          '50%': { transform: 'scale(1.08)', opacity: '0.8' },
        },
      },
      animation: {
        'reveal-up': 'reveal-up 620ms cubic-bezier(.2,.7,.3,1) both',
        'reveal-blur': 'reveal-blur 720ms cubic-bezier(.2,.7,.3,1) both',
        marquee: 'marquee 38s linear infinite',
        shimmer: 'shimmer 2.4s linear infinite',
        breathe: 'breathe 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
export default config
