/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Manrope', 'sans-serif'],
        serif: ['"Cormorant Garamond"', 'serif'],
      },
      colors: {
        primary: {
          DEFAULT: '#cda476',
          hover: '#b88645',
        },
        dark: '#1a120f',
        light: '#fdfcf9',
        coffee: {
          50: '#fdf8f6',
          100: '#f2e8e5',
          200: '#eaddd7',
          300: '#e0cec7',
          400: '#d2bab0',
          500: '#a37b6e',
          600: '#8c6b60',
          700: '#695048',
          800: '#483732',
          900: '#2b211e',
        }
      }
    },
  },
  plugins: [],
}
