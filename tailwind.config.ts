import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        biome: {
          amazonia: '#2D5A27',
          cerrado: '#8B6914',
          mataAtlantica: '#1B5E20',
          caatinga: '#C4A35A',
          pantanal: '#5D8A66',
          pampa: '#7CB342',
        },
      },
      fontFamily: {
        sans: ['var(--font-geist-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-geist-mono)', 'monospace'],
      },
    },
  },
  plugins: [],
};

export default config;
