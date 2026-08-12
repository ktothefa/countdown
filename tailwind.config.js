/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg-main': '#FFF8F6',
        'soft-pink': '#F8D7DF',
        'blush': '#EFA8B8',
        'burgundy': '#7A3046',
        'cream': '#FFF1E8',
        'lavender': '#DCD6F7',
        'dark-text': '#241B1E',
        'muted-text': '#786A6F',
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['Plus Jakarta Sans', 'sans-serif'],
        handwriting: ['Caveat', 'cursive'],
      },
    },
  },
  plugins: [],
}
