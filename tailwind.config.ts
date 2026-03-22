import type { Config } from 'tailwindcss'

export default {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}'],
  darkMode: ['class'],
  theme: {
    extend: {
      screens: {
        '2xl': '1430px',
      },
      fontFamily: {
        satoshi: ['var(--font-satoshi)'],
      },
      colors: {
        primary: '#11a3f3',
        secondary: '#181818',
        backgroundBody: '#EDF0F5',
        black: '#181818',
        colorText: '#181818b3',
        dark: {
          DEFAULT: '#151515',
          100: '#ffffffb3',
          200: '#212220',
          300: '#191A17',
        },
      },
      borderColor: {
        DEFAULT: '#1818181a',
        dark: '#edf0f51a',
      },
    },
  },
  plugins: [],
} satisfies Config
