/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        bgLight: "#f8f7f4",
        bgDark: "#121212",
        textLight: "#000000",
        textDark: "#f8f7f4",
      },
    },
  },
  plugins: [
    require('tailwind-scrollbar-hide')
  ],
};
