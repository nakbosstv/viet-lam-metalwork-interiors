/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Be Vietnam Pro"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        obsidian: {
          DEFAULT: '#0A0A0C',
          deep: '#0D0D10',
          surface: '#111114',
          muted: '#1A1A1F',
        },
        alabaster: {
          DEFAULT: '#F8F8F7',
          mist: '#DDDCD8',
        },
        spark: {
          DEFAULT: '#E86A28',
          light: '#F28C48',
          glow: '#FF7E36',
        },
        hairline: {
          light: '#E5E5E5',
          dark: 'rgba(255, 255, 255, 0.1)',
        },
      },
      letterSpacing: {
        tightest: '-0.04em',
        editorial: '-0.03em',
        tech: '0.14em',
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
};
