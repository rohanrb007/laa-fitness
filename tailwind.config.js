/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#080810',
        primary: '#7C3AED', // Neon Purple Accent
        textLight: '#FAF8F2',
        cardBg: '#0F0F1A',
      },
      fontFamily: {
        display: ['Cabinet Grotesk', 'sans-serif'],
        body: ['Inter Tight', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
