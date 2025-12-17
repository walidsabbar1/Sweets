/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'morocco-red': '#A03030', // Deep terracotta/brick red
        'morocco-blue': '#0066CC', // Vibrant Majorelle blue
        'morocco-gold': '#D4AF37', // Saffron/Gold
        'morocco-cream': '#FDFBF7', // Warm parchment/sand
        'morocco-sand': '#E6DCCF', // Darker sand for borders
        'morocco-dark': '#1A2530', // Deep ink blue/black
        'morocco-green': '#2D5A27', // Olive/Mint
      },
      fontFamily: {
        serif: ['Amiri', 'serif'], 
        sans: ['Lato', 'sans-serif'],
      },
      boxShadow: {
        'card': '0 10px 30px -5px rgba(0, 0, 0, 0.1)',
        'float': '0 20px 40px -5px rgba(0, 0, 0, 0.15)',
      }
    },
  },
  plugins: [],
}