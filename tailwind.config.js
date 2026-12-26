/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      // paleta puxada do site oficial da creche (petroleo + vinho/magenta + off-white)
      colors: {
        brand: {
          teal: '#035772',
          tealDark: '#034459',
          tealDeep: '#023140',
          tealSoft: '#EBF3F5',
          berry: '#A12767',
          berryDark: '#7E1D50',
          berrySoft: '#FAE1E3',
          surface: '#F6F9F5',
        },
      },
    },
  },
  plugins: [],
}
