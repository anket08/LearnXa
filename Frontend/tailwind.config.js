// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      keyframes: {
        heroGradient: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
      },
      animation: {
        'hero-gradient-bg': 'heroGradient 10s ease infinite',
      },
      backgroundSize: {
        '200': '200% 200%',
      },
      backgroundPosition: {
        'center': 'center',
        '0-50': '0% 50%',
        '100-50': '100% 50%',
      }
    },
  },
  plugins: [],
}
