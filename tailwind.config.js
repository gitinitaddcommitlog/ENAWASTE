/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          blue: '#003366',
          green: '#2E7D32',
          dark: '#0a2e4d',
        },
        accent: {
          orange: '#FF6B35',
          yellow: '#FFD700',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        heading: ['Montserrat', 'Poppins', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
