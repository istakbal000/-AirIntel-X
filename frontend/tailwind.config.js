/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        'display': ['Space Grotesk', 'Inter', 'sans-serif'],
        'sans': ['Inter', 'sans-serif'],
      },
      colors: {
        'aqi-good': '#22c55e',
        'aqi-moderate': '#eab308',
        'aqi-unhealthy-sensitive': '#f97316',
        'aqi-unhealthy': '#ef4444',
        'aqi-very-unhealthy': '#a855f7',
        'aqi-hazardous': '#be123c',
        'surface': '#0f172a',
        'surface-light': '#1e293b',
        'surface-lighter': '#334155',
      }
    },
  },
  plugins: [],
}
