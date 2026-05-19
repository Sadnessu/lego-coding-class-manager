/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
    },
    extend: {
      colors: {
        lego: {
          red: "#E3000B",
          yellow: "#FFCC00",
          blue: "#0055A5",
          green: "#009E49",
          black: "#000000",
          white: "#FFFFFF"
        }
      }
    },
  },
  plugins: [],
};
