/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        wood: {
          50: "#faf8f5",
          100: "#f3efe8",
          200: "#e6ddd0",
          300: "#d4c4ac",
          400: "#bfa785",
          500: "#a88d68",
          600: "#8b7356",
          700: "#6d5a45",
          800: "#5a4a3a",
          900: "#4a3e32",
        },
        craft: {
          beige: "#f5f0e8",
          cream: "#fdfbf7",
          dark: "#2d2418",
          accent: "#8b5e34",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Playfair Display", "serif"],
      },
    },
  },
  plugins: [],
};
