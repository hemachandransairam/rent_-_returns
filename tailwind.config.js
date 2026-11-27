/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          yellow: '#FFD43B',
          yellowHover: '#F5C82A',
          yellowLight: '#FFF8DB',
          black: '#171717',
          blackSoft: '#242424',
          bg: '#FFFDF5',
          white: '#FFFFFF',
          grey: '#777777',
          greyLight: '#A3A3A3',
          border: '#E8E4D8',
          borderDark: '#D4CEBF'
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'Plus Jakarta Sans', 'sans-serif'],
        editorial: ['Cabinet Grotesk', 'Syne', 'Space Grotesk', 'sans-serif']
      },
      boxShadow: {
        'brut': '4px 4px 0px #171717',
        'brut-sm': '2px 2px 0px #171717',
        'brut-lg': '8px 8px 0px #171717',
        'brut-yellow': '4px 4px 0px #FFD43B',
        'soft': '0 10px 30px -10px rgba(23, 23, 23, 0.08)',
      }
    },
  },
  plugins: [],
}
