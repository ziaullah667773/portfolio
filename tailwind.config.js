/** @type {import('tailwindcss').Config} */
module.exports = {
  // components/** includes components/lab/. old-designs is NOT read.
  content: ["./pages/**/*.js", "./components/**/*.js", "./data/**/*.js"],
  theme: {
    // From old-designs/tailwind.config.js, needed by the CSS Lab sign-in nav (Nav3 uses "container").
    // The site itself does not use the "container" class.
    container: { center: true, padding: "4rem" },
    extend: { fontFamily: { sans: ['"Figtree Variable"', "system-ui", "sans-serif"] } },
  },
  plugins: [],
};
