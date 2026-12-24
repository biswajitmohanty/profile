import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./components/**/*.tsx', './app/**/*.tsx'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bg: 'var(--bg)',
        ink: 'var(--ink)',
        muted: 'var(--muted)',
        line: 'var(--line)',
        empty: 'var(--empty)',
        sun: 'var(--sun)',
        'on-sun': 'var(--on-sun)',
      },
      fontFamily: { sans: ['var(--font-archivo)', 'system-ui', 'sans-serif'] },
    },
  },
};

export default config;
