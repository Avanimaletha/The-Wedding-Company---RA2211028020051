/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'sky-gradient': 'linear-gradient(135deg, #87CEEB 0%, #B0E0E6 100%)',
        'light-blue': '#E0F6FF',
        'bright-blue': '#87CEEB',
        'dark-teal': '#2C5282',
        'bright-pink': '#FF1493',
        'pale-blue': '#ADD8E6',
      },
      fontFamily: {
        'sans': ['Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'sans-serif'],
        'serif': ['Georgia', 'serif'],
      },
      fontSize: {
        'title': ['48px', '56px'],
        'heading': ['32px', '40px'],
        'body': ['16px', '24px'],
      },
    },
  },
  plugins: [],
}
