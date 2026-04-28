/** @type {import('tailwindcss').Config} */
export default {
  content: ["./app.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        tiffany: "#0ABAB5",
        offwhite: "#FAF9F6",
        anthracite: "#1F2937",
      },
      fontFamily: {
        serif: ["'Cormorant Garamond'", "serif"],
        sans: ["'Inter'", "sans-serif"],
      },
    },
  },
  plugins: [],
};
