/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./pages/**/*.js", "./components/**/*.js", "./data/**/*.js"],
  theme: { extend: { fontFamily: { sans: ['"Figtree Variable"', "system-ui", "sans-serif"] } } },
  plugins: [],
};
