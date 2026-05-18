/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        blush: {
          50: '#fff8fc',
          100: '#ffeef7',
          200: '#ffd8eb',
          300: '#ffb6d6',
          400: '#f77fad',
          500: '#ec5f95',
        },
        lavender: {
          50: '#fbf7ff',
          100: '#f4ecff',
          200: '#eadcff',
          300: '#d7c2fb',
          500: '#9f82c5',
        },
        plum: '#5f5369',
        ink: '#34303a',
      },
      boxShadow: {
        soft: '0 18px 55px rgba(198, 132, 174, 0.16)',
        card: '0 18px 42px rgba(130, 93, 116, 0.10)',
        glow: '0 12px 30px rgba(247, 127, 173, 0.25)',
      },
      fontFamily: {
        sans: ['Poppins', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        logo: ['"Brush Script MT"', '"Segoe Script"', 'cursive'],
      },
      keyframes: {
        floatIn: {
          '0%': { opacity: '0', transform: 'translateY(22px) scale(0.98)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        softPulse: {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.04)' },
        },
      },
      animation: {
        floatIn: 'floatIn 0.65s ease both',
        softPulse: 'softPulse 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
