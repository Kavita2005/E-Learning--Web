/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Clash Display'","'Playfair Display'","serif"],
        body: ["'Plus Jakarta Sans'","sans-serif"],
        mono: ["'Fira Code'","monospace"],
      },
      colors: {
        sciqus: {
          50:  "#f0f4ff",
          100: "#e0eaff",
          200: "#c4d4ff",
          300: "#a3b8fe",
          400: "#7c91fb",
          500: "#5b6ef5",
          600: "#4350ea",
          700: "#3640d0",
          800: "#2e38a8",
          900: "#1e2470",
        },
        cream: "#faf9f6",
        ink:   "#0f0e17",
      },
    },
  },
  plugins: [],
};
