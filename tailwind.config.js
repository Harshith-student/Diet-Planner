/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#3b82f6', // Tailwind blue-500
        secondary: '#10b981', // Tailwind emerald-500
      }
    },
  },
  plugins: [],
}
