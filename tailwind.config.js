/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'sown-green': {
          DEFAULT: '#047857',
          light: '#059669',
          dark: '#065F46',
        },
        'sown-gold': {
          DEFAULT: '#F59E0B',
          light: '#FBBF24',
          dark: '#D97706',
        },
        'sown-bg': '#F8FAFC',
        'sown-text-body': '#334155',
        'sown-text-heading': '#0F172A',
        'sown-divider': '#E2E8F0',
      },
      fontFamily: {
        outfit: ['Outfit', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
