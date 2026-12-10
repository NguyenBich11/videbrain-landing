import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          espresso: '#2F221A',
          espressoDeep: '#221812',
          espressoSoft: '#3E2E24',
          amber: '#F5A800',
          amberHover: '#D99200',
          amberBright: '#FEB80B',
          amberSoft: '#FEF7E6',
          terracotta: '#9A441A',
          terracottaSoft: '#FDF1EB',
          ivory: '#FAF6EE',
          sand: '#F3ECE0',
          stone: '#E6DDD0',
          body: '#4A3B32',
          muted: '#75645A',
        },
      },
      fontFamily: {
        sans: ['var(--font-be-vietnam-pro)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-jetbrains-mono)', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(34, 24, 18, 0.05), 0 8px 24px -8px rgba(47, 34, 26, 0.08)',
        elevated: '0 4px 12px rgba(34, 24, 18, 0.08), 0 20px 44px -16px rgba(47, 34, 26, 0.16)',
      },
    },
  },
  plugins: [],
};

export default config;
