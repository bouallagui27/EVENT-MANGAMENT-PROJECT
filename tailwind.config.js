/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        
        mainBg: '#0B0F1A',
        primary: '#6366F1',
        secondary: '#A855F7',
        accent: '#10B981',
      },
    },
  },
  plugins: [],
}