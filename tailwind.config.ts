import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        white: '#FAF8F4',
        primary: {
          DEFAULT: '#4A312C',
          light: '#6A514B',
          dark: '#4A312C',
        },
        gold: {
          DEFAULT: '#E7D5C5',
          mustard: '#B8322A',
        },
        spice: {
          red: '#B8322A',
          bronze: '#E7D5C5',
        },
        neutral: {
          cream: '#FAF8F4',
          beige: '#E7D5C5',
          white: '#FAF8F4',
          black: '#4A312C',
          gray: '#6A514B',
          brown: '#4A312C',
        },
        olive: {
          DEFAULT: '#6A514B',
          dark: '#4A312C',
        },
      },
      fontFamily: {
        heading: ['var(--font-playfair)', 'serif'],
        body: ['var(--font-poppins)', 'sans-serif'],
      },
      boxShadow: {
        warm: '0 18px 45px rgba(74, 49, 44, 0.14)',
      },
    },
  },
  plugins: [],
};

export default config;
