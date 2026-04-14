import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#005CFF',
      },
      boxShadow: {
        card: '0 10px 30px rgba(0,0,0,.07)',
      },
    },
  },
  plugins: [],
};

export default config;
