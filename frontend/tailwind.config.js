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
          50: '#f0f7f2',
          100: '#dcede1',
          200: '#bcdbc6',
          300: '#8fc2a0',
          400: '#5ea377',
          500: '#2D5A3D', // Main primary
          600: '#2a5038',
          700: '#24412f',
          800: '#1f3527',
          900: '#1a2c21',
        },
        secondary: {
          50: '#fdf9ef',
          100: '#f9f0d5',
          200: '#f2dea8',
          300: '#e9c872',
          400: '#D4A853', // Main secondary (gold)
          500: '#c4913a',
          600: '#a6732e',
          700: '#875728',
          800: '#704727',
          900: '#5e3c24',
        },
        neutral: {
          50: '#F8F6F3', // Main cream
          100: '#f1ede7',
          200: '#e5ded4',
          300: '#d4c9b9',
          400: '#c0b09a',
          500: '#a99780',
          600: '#9a856e',
          700: '#806d5c',
          800: '#695a4e',
          900: '#574b42',
        },
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'slide-down': 'slideDown 0.3s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideDown: {
          '0%': { opacity: '0', transform: 'translateY(-10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
