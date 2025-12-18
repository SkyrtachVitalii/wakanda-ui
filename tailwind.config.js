/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        cyber: ['Orbitron', 'sans-serif'],
        body: ['Rajdhani', 'sans-serif'],
      },
      colors: {
        'wakanda-dark': '#0B0C10',
        'wakanda-gray': '#1F2833',
        'neon-cyan': '#66FCF1',
        'neon-green': '#45A29E',
      },
      backgroundImage: {
        'grid-pattern': "linear-gradient(to right, rgba(102, 252, 241, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(102, 252, 241, 0.05) 1px, transparent 1px)",
      }
    },
  },
  plugins: [],
}