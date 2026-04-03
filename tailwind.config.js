/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        'db-red': '#FF3621',
        'db-navy': '#1B3139',
        'db-navy-mid': '#243d47',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      boxShadow: {
        card: '0 2px 8px rgba(0,0,0,0.06)',
        'card-hover': '0 8px 28px rgba(0,0,0,0.11)',
      },
      fontWeight: {
        extrabold: '800',
      },
    },
  },
  plugins: [],
}
