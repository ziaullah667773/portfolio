# My fixes for the CSS Lab designs

Bugs found in my 2023 designs. They were copied as they were, on purpose. I fix them myself.
Line numbers are in the copied files (they match the originals unless a note says otherwise).

## Group 1: menus and dropdowns

### Icon menu (`/css-lab/icon-menu`)
- [ ] `components/lab/menus/AnimatedNav3.js`, lines 8–15: `useEffect` has no dependency array and no cleanup, so every render adds another click listener to each `.list` item.
- [ ] `components/lab/menus/AnimatedNav3.js`, line 55: a `<div className='indicator'>` is placed directly inside `<ul>` (invalid HTML).
- [ ] `components/lab/menus/AnimatedNav3.js`, lines 21–53: links use `href="#"`, so a click adds `#` to the address and jumps to the top of the page.
- [ ] `components/lab/menus/AnimatedNav3.js`, line 37: "message" is lowercase, the other labels start with a capital letter.
- [ ] `styles/lab.css`, line 154 (old `globals.css` line 363): typo `transltateY`, so this line is ignored.

### Gradient menu (`/css-lab/gradient-menu`)
- [ ] `components/lab/menus/AnimatedNav.js`, line 6: `nav` is read from `content` but only used in commented-out code.
- [ ] `components/lab/menus/AnimatedNav.js`, line 26: fixed width `w-[500px]` with centring; at 375px "Home" is cut off on the left and cannot be scrolled to.
- [ ] `styles/lab.css`, lines 25–40: hover positions of the gradient block are fixed pixel values, so they only line up with this font and text size.
- [ ] `styles/lab.css`, line 5: `.animated-nav{}` is an empty rule (only a comment inside).
- [ ] `components/lab/menus/Content.js`, lines 1–9: eight icons are imported and never used.

### Underline menu (`/css-lab/underline-menu`)
- [ ] `components/lab/menus/AnimatedNav2.js`, line 7: link text `#333` on a black bar, so the links are almost invisible until hover.
- [ ] `components/lab/menus/AnimatedNav2.js`, line 7: at 375px the menu is wider than the screen and the left side is cut off.

### Dropdown select (`/css-lab/dropdown-select`)
- [ ] `components/lab/menus/Dropdown.js`, line 1: `useRef` is imported and never used.
- [ ] `components/lab/menus/Dropdown.js`, line 40: `shadow-[0 0px rgba(0,0,0,.1)]` is not a valid Tailwind value (it has spaces), so no shadow is made.
- [ ] `components/lab/menus/Dropdown.js`, line 17: the text is changed with `innerHTML`, outside React.
- [ ] `components/lab/menus/Dropdown.js`, line 40: the opener is a `div`, so it cannot be opened with the keyboard.

### Dropdown button (`/css-lab/dropdown-button`)
- [ ] `components/lab/menus/Dropdown2.js`, lines 26–28: `<a href="">` reloads the page when an item is clicked.
- [ ] `components/lab/menus/Dropdown2.js`, line 22: the opener is a `div`, so it cannot be opened with the keyboard.
- [ ] `styles/lab.css`, line 301 (old `globals.css` line 510): typo `inline-black`, so this line is ignored.
- [ ] `styles/lab.css`, line 294: `.box{}` is an empty rule.

### Mega menu (`/css-lab/mega-menu`)
- [ ] `components/lab/menus/NavLinks.js`, lines 17, 41, 78: menu headings are `<h1>`, so the page has many `h1` elements.
- [ ] `components/lab/menus/NavLinks.js`, lines 55, 101: `<li>` has no parent `<ul>` (invalid HTML), so bullets show in the desktop panel.
- [ ] `components/lab/menus/NavLinks.js`, lines 17, 78: the clickable headings cannot be reached with the keyboard.
- [ ] `components/lab/menus/NavLinks.js`, line 34: the desktop panel opens on hover only, not with the keyboard.

### All Group 1 pages
- [ ] `pages/css-lab/*.js` (wrappers copied from my old pages): `top-[12rem]` does nothing, because the element has no `position`.
