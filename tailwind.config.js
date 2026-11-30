/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: '#008CFF',
          'blue-dark': '#006FD6',
          navy: '#072756',
          ink: '#070D19',
          surface: '#F7F9FC',
          tint: '#EFF6FF',
        },
      },
      fontFamily: {
        heading: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        aeline: '0 10px 35px -10px rgba(7, 39, 86, 0.08)',
        'aeline-lg': '0 24px 60px -15px rgba(7, 39, 86, 0.14)',
      },
    },
  },
  plugins: [],
};
