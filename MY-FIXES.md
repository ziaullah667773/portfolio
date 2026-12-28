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

## Group 2: sign-in pages

### Sunset sign-in (`/css-lab/sunset-sign-in`)
- [ ] `components/lab/signin/SignupSignin.js`, lines 26–31: the cleanup removes a new function, so no listener is really removed; the Sign In link listener (line 22) is never removed.
- [ ] `components/lab/signin/SignupSignin.js`, line 42: typo `bg-transperant`, so this class does nothing.
- [ ] `components/lab/signin/SignupSignin.js`, lines 73 and 130: two inputs with `id="email"`; lines 82 and 139: two inputs with `id="password"`. The Sign Up labels point to the Sign In fields.
- [ ] `components/lab/signin/SignupSignin.js`, lines 88 and 145: `<label htmlFor="">` is empty.
- [ ] `components/lab/signin/SignupSignin.js`, line 103: "Don`&apos;t" shows a stray backtick on the page ("Don`'t").
- [ ] `components/lab/signin/SignupSignin.js`, lines 105 and 158: the switch links use `href="#"`.
- [ ] `components/lab/signin/SignupSignin.js`, lines 67 and 115: `<form action="">`, so pressing Sign In or Sign Up reloads the page.
- [ ] `components/lab/signin/SignupSignin.js`, line 114: the Sign Up form is hidden with a fixed `translate-x-[430px]`; on wide screens it peeks out next to Sign In (69px at 1600px wide, 170px at 1920px).
- [ ] `components/lab/signin/SignupSignin.js`, lines 39 and 42: fixed `h-[550px]` and `p-[80px]`; at 375px the text overlaps and the form is cut off.
- [ ] `components/lab/signin/SignupSignin.js`, lines 54–55: "Lorem ipsum" placeholder text.
- [ ] `components/lab/signin/Nav3.js`, lines 23–35: the search form has `action=""` (reloads the page) and the search input has no label.
- [ ] `components/lab/signin/Nav3.js`, line 9: at 375px the links and the 250px search box do not fit; the search box is cut off.
- [ ] `components/lab/signin/Content.js`, lines 1–9: eight icons are imported and never used.

### Glass sign-in (`/css-lab/glass-sign-in`)
- [ ] `components/lab/signin/Design02.js`, line 6: `AiFillInstagram` is imported and never used.
- [ ] `components/lab/signin/Design02.js`, lines 30–33: `checkboxLabel`, `forgotPasswordLabel`, `submitLabel` and `registerLabel` are defined but the form uses fixed text instead.
- [ ] `components/lab/signin/Design02.js`, lines 55–60: the cleanup removes a new function, so no listener is really removed; the Sign In and close listeners (lines 47–52) are never removed.
- [ ] `components/lab/signin/Design02.js`, lines 92, 136, 145, 154: the inputs have no `placeholder`, so the `:not(:placeholder-shown)` rule always matches and the labels always sit above the line, even when the field is empty.
- [ ] `components/lab/signin/Design02.js`, lines 92 and 145–154: the ids `email` and `password` are used twice (Sign In and Sign Up).
- [ ] `components/lab/signin/Design02.js`, lines 101 and 160: `<label htmlFor="">` is empty.
- [ ] `components/lab/signin/Design02.js`, lines 104, 118, 173: links use `href="#login"` and `href="#"`.
- [ ] `components/lab/signin/Design02.js`, lines 84 and 130: `<form action="">`, so pressing Sign In or Sign Up reloads the page.
- [ ] `components/lab/signin/Design02.js`, line 64: `mt-20` (space for my old fixed navbar) leaves an empty band above the design.
- [ ] `components/lab/signin/Design02.js`, lines 69 and 77: fixed widths 500px + 400px side by side; below about 920px the black box is cut off on the left and "I'm a" breaks onto two lines.
- [ ] `components/lab/signin/Nav4.js`, lines 6–18: the Login button listener is never removed (no cleanup).
- [ ] `components/lab/signin/Nav4.js`, line 20: fixed `px-[100px]`; at 375px the links overflow and the Login button overlaps "Logo".
