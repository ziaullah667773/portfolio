/** @type {import('tailwindcss').Config} */
module.exports = {
  // components/** includes components/lab/. old-designs is NOT read.
  content: ["./pages/**/*.js", "./components/**/*.js", "./data/**/*.js"],
  theme: {
    // From old-designs/tailwind.config.js, needed by the CSS Lab sign-in nav (Nav3 uses "container").
    // The site itself does not use the "container" class.
    container: { center: true, padding: "4rem" },
    extend: {
      // Poppins and Paprika: old font names used by the CSS Lab light portfolio (font-Poppins, font-Paprika).
      fontFamily: {
        sans: ['"Figtree Variable"', "system-ui", "sans-serif"],
        // Loaded with next/font on the light portfolio page only (pages/css-lab/light-portfolio.js).
        Poppins: ["var(--font-poppins)", "Poppins", "sans-serif"],
        Paprika: ["var(--font-paprika)", "Paprika", "serif"],
      },
      // Old colours and gradient used by the CSS Lab school dashboard and light portfolio.
      colors: { dark_primary: "#06223F", bg_light_primary: "#F5F9FD" },
      backgroundImage: { primaryLinear: "linear-gradient(180deg, #B6CCF5 0.48%, #D5E3F1 100%)" },
    },
  },
  plugins: [],
};
