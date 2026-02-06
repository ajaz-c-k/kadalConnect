/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Adding some custom coastal colors for KadalConnect
        'ocean-blue': '#0077b6',
        'sand': '#f4a261',
      },
    },
  },
  plugins: [],
}