// All the text for the CSS Lab (/css-lab).
// Set ready: true when a design page is checked. Only ready designs show in production.

export const lab = {
  title: "CSS Lab",
  intro: "Designs I coded by hand in 2023 to practise CSS and React. In 2026 I used an AI tool to fix bugs and phone layouts.",
  // Short text for the optional card on the home page (profile.showLab in data/portfolio.js).
  card: "Small designs I coded by hand in 2023: menus, dropdowns, sign-in pages and full pages.",
};

export const designs = [
  // Group 1: menus and dropdowns
  { slug: "icon-menu", name: "Icon menu", text: "A menu bar where a round marker moves to the icon you click.", ready: true },
  { slug: "gradient-menu", name: "Gradient menu", text: "A gradient block slides behind the link under your mouse.", ready: true },
  { slug: "underline-menu", name: "Underline menu", text: "Links get a glowing underline when you point at them.", ready: true },
  { slug: "dropdown-select", name: "Dropdown select", text: "A select box whose options drop down one by one.", ready: true },
  { slug: "dropdown-button", name: "Dropdown button", text: "A button whose arrow turns and whose items slide in.", ready: true },
  { slug: "mega-menu", name: "Mega menu", text: "A large menu with link groups, open on hover on desktop and on tap on mobile.", ready: false },
  // Group 2: sign-in pages
  { slug: "sunset-sign-in", name: "Sunset sign-in", text: "A blurred sign-in box over a sunset gradient that slides to a sign-up form.", ready: false },
  { slug: "glass-sign-in", name: "Glass sign-in", text: "A glass sign-in box that opens from the Login button, next to a typing text effect.", ready: false },
  // Group 3: full pages
  { slug: "school-dashboard", name: "School dashboard", text: "A school dashboard with a student table, a search box and an Add Student form that opens in a pop-up.", ready: false },
  { slug: "light-portfolio", name: "Light portfolio", text: "A light portfolio page with a pop-up icon menu, a hero that slides in, and service cards that blur on hover.", ready: false },
];

// Find one design by its slug (used by each design page).
export const getDesign = (slug) => designs.find((d) => d.slug === slug);
