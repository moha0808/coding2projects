/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        studio: {
          bg: '#060608',
          surface: '#0D0D12',
          elevated: '#14141C',
          orange: '#FF5A1F',
          'orange-hot': '#FF7847',
          purple: '#8B5CF6',
          blue: '#008CFF',
        },
      },
      fontFamily: {
        heading: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
