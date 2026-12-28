# My fixes for the CSS Lab designs

Bugs found in my 2023 designs. They were first copied as they were, on purpose.
Items marked [x] were fixed in 2026 (with an AI tool), keeping the original look.
The open items belong to the icon menu and the dropdown select, which were left unchanged on purpose.
Line numbers are in the copied files (they match the originals unless a note says otherwise).

## Group 1: menus and dropdowns

### Icon menu (`/css-lab/icon-menu`)
- [ ] `components/lab/menus/AnimatedNav3.js`, lines 8–15: `useEffect` has no dependency array and no cleanup, so every render adds another click listener to each `.list` item.
- [ ] `components/lab/menus/AnimatedNav3.js`, line 55: a `<div className='indicator'>` is placed directly inside `<ul>` (invalid HTML).
- [ ] `components/lab/menus/AnimatedNav3.js`, lines 21–53: links use `href="#"`, so a click adds `#` to the address and jumps to the top of the page.
- [ ] `components/lab/menus/AnimatedNav3.js`, line 37: "message" is lowercase, the other labels start with a capital letter.
- [ ] `styles/lab.css`, line 154 (old `globals.css` line 363): typo `transltateY`, so this line is ignored.

### Gradient menu (`/css-lab/gradient-menu`)
- [x] `components/lab/menus/AnimatedNav.js`, line 6: `nav` is read from `content` but only used in commented-out code.
- [x] `components/lab/menus/AnimatedNav.js`, line 26: fixed width `w-[500px]` with centring; at 375px "Home" is cut off on the left and cannot be scrolled to.
- [x] `styles/lab.css`, lines 25–40: hover positions of the gradient block are fixed pixel values, so they only line up with this font and text size.
- [x] `styles/lab.css`, line 5: `.animated-nav{}` is an empty rule (only a comment inside).
- [x] `components/lab/menus/Content.js`, lines 1–9: eight icons are imported and never used.

### Underline menu (`/css-lab/underline-menu`)
- [x] `components/lab/menus/AnimatedNav2.js`, line 7: link text `#333` on a black bar, so the links are almost invisible until hover.
- [x] `components/lab/menus/AnimatedNav2.js`, line 7: at 375px the menu is wider than the screen and the left side is cut off.

### Dropdown select (`/css-lab/dropdown-select`)
- [ ] `components/lab/menus/Dropdown.js`, line 1: `useRef` is imported and never used.
- [ ] `components/lab/menus/Dropdown.js`, line 40: `shadow-[0 0px rgba(0,0,0,.1)]` is not a valid Tailwind value (it has spaces), so no shadow is made.
- [ ] `components/lab/menus/Dropdown.js`, line 17: the text is changed with `innerHTML`, outside React.
- [ ] `components/lab/menus/Dropdown.js`, line 40: the opener is a `div`, so it cannot be opened with the keyboard.

### Dropdown button (`/css-lab/dropdown-button`)
- [x] `components/lab/menus/Dropdown2.js`, lines 26–28: `<a href="">` reloads the page when an item is clicked.
- [x] `components/lab/menus/Dropdown2.js`, line 22: the opener is a `div`, so it cannot be opened with the keyboard.
- [x] `styles/lab.css`, line 301 (old `globals.css` line 510): typo `inline-black`, so this line is ignored.
- [x] `styles/lab.css`, line 294: `.box{}` is an empty rule.

### Mega menu (`/css-lab/mega-menu`)
- [x] `components/lab/menus/NavLinks.js`, lines 17, 41, 78: menu headings are `<h1>`, so the page has many `h1` elements.
- [x] `components/lab/menus/NavLinks.js`, lines 55, 101: `<li>` has no parent `<ul>` (invalid HTML), so bullets show in the desktop panel.
- [x] `components/lab/menus/NavLinks.js`, lines 17, 78: the clickable headings cannot be reached with the keyboard.
- [x] `components/lab/menus/NavLinks.js`, line 34: the desktop panel opens on hover only, not with the keyboard.

### All Group 1 pages
- [ ] `pages/css-lab/*.js` (wrappers copied from my old pages): `top-[12rem]` does nothing, because the element has no `position`. (Removed in 2026 everywhere except the icon menu and dropdown select pages, which were left unchanged on purpose.)

## Group 2: sign-in pages

### Sunset sign-in (`/css-lab/sunset-sign-in`)
- [x] `components/lab/signin/SignupSignin.js`, lines 26–31: the cleanup removes a new function, so no listener is really removed; the Sign In link listener (line 22) is never removed.
- [x] `components/lab/signin/SignupSignin.js`, line 42: typo `bg-transperant`, so this class does nothing.
- [x] `components/lab/signin/SignupSignin.js`, lines 73 and 130: two inputs with `id="email"`; lines 82 and 139: two inputs with `id="password"`. The Sign Up labels point to the Sign In fields.
- [x] `components/lab/signin/SignupSignin.js`, lines 88 and 145: `<label htmlFor="">` is empty.
- [x] `components/lab/signin/SignupSignin.js`, line 103: "Don`&apos;t" shows a stray backtick on the page ("Don`'t").
- [x] `components/lab/signin/SignupSignin.js`, lines 105 and 158: the switch links use `href="#"`.
- [x] `components/lab/signin/SignupSignin.js`, lines 67 and 115: `<form action="">`, so pressing Sign In or Sign Up reloads the page.
- [x] `components/lab/signin/SignupSignin.js`, line 114: the Sign Up form is hidden with a fixed `translate-x-[430px]`; on wide screens it peeks out next to Sign In (69px at 1600px wide, 170px at 1920px).
- [x] `components/lab/signin/SignupSignin.js`, lines 39 and 42: fixed `h-[550px]` and `p-[80px]`; at 375px the text overlaps and the form is cut off.
- [x] `components/lab/signin/SignupSignin.js`, lines 54–55: "Lorem ipsum" placeholder text.
- [x] `components/lab/signin/Nav3.js`, lines 23–35: the search form has `action=""` (reloads the page) and the search input has no label.
- [x] `components/lab/signin/Nav3.js`, line 9: at 375px the links and the 250px search box do not fit; the search box is cut off.
- [x] `components/lab/signin/Content.js`, lines 1–9: eight icons are imported and never used.

### Glass sign-in (`/css-lab/glass-sign-in`)
- [x] `components/lab/signin/Design02.js`, line 6: `AiFillInstagram` is imported and never used.
- [x] `components/lab/signin/Design02.js`, lines 30–33: `checkboxLabel`, `forgotPasswordLabel`, `submitLabel` and `registerLabel` are defined but the form uses fixed text instead.
- [x] `components/lab/signin/Design02.js`, lines 55–60: the cleanup removes a new function, so no listener is really removed; the Sign In and close listeners (lines 47–52) are never removed.
- [x] `components/lab/signin/Design02.js`, lines 92, 136, 145, 154: the inputs have no `placeholder`, so the `:not(:placeholder-shown)` rule always matches and the labels always sit above the line, even when the field is empty.
- [x] `components/lab/signin/Design02.js`, lines 92 and 145–154: the ids `email` and `password` are used twice (Sign In and Sign Up).
- [x] `components/lab/signin/Design02.js`, lines 101 and 160: `<label htmlFor="">` is empty.
- [x] `components/lab/signin/Design02.js`, lines 104, 118, 173: links use `href="#login"` and `href="#"`.
- [x] `components/lab/signin/Design02.js`, lines 84 and 130: `<form action="">`, so pressing Sign In or Sign Up reloads the page.
- [x] `components/lab/signin/Design02.js`, line 64: `mt-20` (space for my old fixed navbar) leaves an empty band above the design.
- [x] `components/lab/signin/Design02.js`, lines 69 and 77: fixed widths 500px + 400px side by side; below about 920px the black box is cut off on the left and "I'm a" breaks onto two lines.
- [x] `components/lab/signin/Nav4.js`, lines 6–18: the Login button listener is never removed (no cleanup).
- [x] `components/lab/signin/Nav4.js`, line 20: fixed `px-[100px]`; at 375px the links overflow and the Login button overlaps "Logo".

## Group 3: full pages

### School dashboard (`/css-lab/school-dashboard`)
Note: in `Students.js` the unused `react-data-table-component` import (old line 3) was removed, so every line below it is 1 lower than in the original.
- [x] `components/lab/school/Students.js`, lines 195 and 273–277: `records` starts as the `data` array, and the filter checks `includes(records)` with that array, so the table shows no students when the page opens. Rows only appear after you type in the search box.
- [x] `components/lab/school/Students.js`, line 230: the search box puts a text string into `records`, the state that holds the list of students.
- [x] `components/lab/school/Students.js`, lines 275–276: the names are lowercased but the typed text is not, so a search with a capital letter (for example "S") finds nothing.
- [x] `components/lab/school/Students.js`, line 279: `item={item}` on `<tr>` is not a real HTML attribute; it ends up in the page as `item="[object Object]"`.
- [x] `components/lab/school/Students.js`, lines 215–224: `handleAddStudent` is never called, so the Add Student form cannot add anyone; line 217 would also give every new student the same id (`data.length + 1`).
- [x] `components/lab/school/Students.js`, line 298: the form has no submit button and no submit handler.
- [x] `components/lab/school/Students.js`, line 292: `Modal.setAppElement` is never called, so react-modal warns in the console and screen readers still see the page behind the pop-up.
- [x] `components/lab/school/Students.js`, lines 315, 338, 361, 384: `class=` is used in JSX instead of `className=` (console warning).
- [x] `components/lab/school/Students.js`, lines 323, 346, 369, 392: `for=` is used in JSX instead of `htmlFor=` (console warning).
- [x] `components/lab/school/Students.js`, lines 318, 341, 364, 387: all 44 inputs share the id `floating_outlined`, so every label points to the first input.
- [x] `components/lab/school/Students.js`, lines 152–154 and 178: input types `"text area"` and `"select"` do not exist, so Address, Province, City and Status are plain text boxes.
- [x] `components/lab/school/Students.js`, lines 405–408: the close icon is an SVG with `onClick`, not a button, so the pop-up cannot be closed with the keyboard (only Esc works).
- [x] `components/lab/school/Students.js`, line 299: `grid-cols-4` with `gap-[8rem]` squeezes the fields at 375px; the labels break and the fourth column is cut off.
- [x] `components/lab/school/Nav2.js`, line 9: the fixed menu sits over the top of the student list and covers the search box and the Add Student button.
- [x] `components/lab/school/Nav2.js`, line 9: the menu is one row that never wraps; at 375px most links are off the right edge and cannot be reached.
- [x] `components/lab/school/Nav2.js`, line 12: `${i===active&&"..."}` puts the word `false` into the class list of every link that is not active.
- [x] `components/lab/school/Content.js`, lines 15–43: eight menu items link to `#home`, so they all go back to the top.
- [x] `components/lab/school/Layout2.js`, line 10: `dark:bg-slate-00` is not a real Tailwind colour, so no class is made.

### Light portfolio (`/css-lab/light-portfolio`)
Note: in `Hero.js` the unused `import "animate.css"` (old line 4) was removed, so every line below it is 1 lower than in the original.
- [x] `components/lab/portfolio/Hero.js`, lines 15 and 24: `trasition` instead of `transition`, so the fade-up timing is ignored and framer-motion warns that it cannot animate "trasition".
- [x] `components/lab/portfolio/Hero.js`, line 25: `straggerChildren` instead of `staggerChildren`; line 22: the variable is named `stragger`.
- [x] `components/lab/portfolio/Hero.js`, line 2: imports `Content`, which `Content.js` does not export (it is `undefined`).
- [x] `components/lab/portfolio/Hero.js`, lines 1 and 3: `useState` and `Image` are imported but not used.
- [x] `components/lab/portfolio/Hero.js`, line 34: `exit={{opacity:0}}` does nothing without `AnimatePresence`.
- [x] `components/lab/portfolio/Hero.js`, line 62: `z-[]` is an empty value, so no class is made.
- [x] `components/lab/portfolio/Hero.js`, line 38: "ZIA" in `#EAF2F2` on the light blue panel is very hard to read.
- [x] `components/lab/portfolio/Hero.js`, line 38: `right-[-14%]` pushes the rotated name past the right edge; at 375px the page is 5px wider than the screen.
- [x] `components/lab/portfolio/Hero.js`, line 64 and `components/lab/portfolio/Hireme.js`, line 14: the photos have `alt=""`.
- [x] `components/lab/portfolio/Hireme.js`, line 10: `text-bold` is not a Tailwind class (`font-bold` is), so "Hire Me" is not bold.
- [x] `components/lab/portfolio/Hireme.js`, line 16: `loading-7` is not a Tailwind class (typo for `leading-7`).
- [x] `components/lab/portfolio/Hero.js`, `Hireme.js`, `Services.js`: the fonts Poppins and Paprika are never loaded, so the headings show in the browser's default serif font.
- [x] `components/lab/portfolio/Nav1.js`, line 87: the menu opener is a `div`, so it cannot be opened with the keyboard.
- [x] `components/lab/portfolio/Nav1.js`, line 93: the menu links are icons only, with no text or label for screen readers.
- [x] `components/lab/portfolio/Nav1.js`, line 93: `${i===active&&'...'}` puts the word `false` into the class list of every link that is not active.
- [x] `components/lab/portfolio/Content.js`, lines 15, 23 and 27: the menu links to `#skills`, `#projects` and `#contact`, but the page has no such sections.
- [x] `components/lab/portfolio/Nav1.js`, lines 1–75: the old version of the menu is left in the file as commented-out code.
