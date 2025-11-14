import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './contexts/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        green: {
          DEFAULT: 'hsl(75, 94%, 57%)',
          light: 'hsl(75, 94%, 50%)',
          dark: 'hsl(75, 94%, 45%)',
        },
        gray: {
          100: 'hsl(0, 0%, 96%)',
          200: 'hsl(0, 0%, 90%)',
          300: 'hsl(0, 0%, 80%)',
          400: 'hsl(0, 0%, 60%)',
          500: 'hsl(0, 0%, 40%)',
          600: 'hsl(0, 0%, 30%)',
          700: 'hsl(0, 0%, 20%)',
          800: 'hsl(0, 0%, 12%)',
          900: 'hsl(0, 0%, 8%)',
        },
        white: {
          DEFAULT: 'hsl(0, 0%, 100%)',
        },
        dark: {
          bg: 'hsl(0, 0%, 8%)',
          card: 'hsl(0, 0%, 12%)',
          text: 'hsl(0, 0%, 100%)',
        },
        light: {
          bg: 'hsl(0, 0%, 98%)',
          card: 'hsl(0, 0%, 100%)',
          text: 'hsl(0, 0%, 20%)',
        },
      },
      fontFamily: {
        inter: ['var(--font-inter)', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
export default config

