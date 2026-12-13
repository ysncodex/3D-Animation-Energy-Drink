import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  corePlugins: { preflight: false }, // small custom reset in global.css
  theme: {
    extend: {
      colors: { brand: '#e0e600' },
      screens: { portrait: { raw: '(max-aspect-ratio: 9/10)' } },
    },
  },
} satisfies Config;
