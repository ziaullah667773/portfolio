# How the new parts of this site work

This file explains the new code in simple English, so I can talk about it in an interview.

## The new files

| File | What it does |
| --- | --- |
| `pages/projects/dracarys.js` | The Dracarys project page at `/projects/dracarys`. It shows the problem, how one order works, the live demo, two real problems, my part and the tools. |
| `data/dracarys.js` | All the text for the Dracarys page. To change the words, I only edit this file. |
| `lib/stock.mjs` | The stock logic for the demo. Plain JavaScript functions, no React, no API calls. |
| `lib/stock.test.mjs` | Tests for the stock logic. Run them with `npm.cmd test`. They use Node's built-in test runner, so no extra package is needed. |
| `components/StockDemo.js` | The demo screen: three shop cards, the buttons, the sum line and the log. It uses the functions from `lib/stock.mjs`. |
| `components/useReveal.js` | A small React hook that makes sections fade up when they scroll into view. |
| `components/Seo.js` | Puts the page title, description and Open Graph tags in the `<head>`, so links look good on LinkedIn and WhatsApp. |
| `pages/404.js` | The "Page not found" page, with a link back home. |

Changed files: `components/Navbar.js` (links work from every page, and the link for the section on screen is highlighted), `components/Projects.js` ("See how it works" button, new colours), `components/Skills.js` ("Now learning" box, new colours), `components/Hero.js` ("Download CV" button, shown only when a CV is set), `pages/index.js` (new section order), `data/portfolio.js` (`cv`, `siteUrl`, `nowLearning`), `styles/globals.css` (highlight and fade-up animations), `package.json` (`test` script).

## The stock state

The demo keeps one object:

```js
{ onHand: 12, reserved: 0, safety: 2, processedIds: [], log: [] }
```

- `onHand`: pieces in the warehouse.
- `reserved`: pieces already promised to orders.
- `safety`: a small buffer we never sell, in case a count is wrong.
- `processedIds`: ids of orders we have already counted.
- `log`: messages, newest first.

`sellable(state)` is `onHand − reserved − safety`, but never below 0 (`Math.max(0, …)`).

## How `receiveOrder(state, order)` works, step by step

`order` looks like `{ id: "#3", shop: "Shopee", qty: 1 }`.

1. **Check the quantity.** If `qty` is not a whole number above 0 (for example `0`, `-5`, `1.5`, `undefined` or the text `"2"`), the order is refused with "Wrong quantity, order refused". Stock does not change and the id is not saved. `Number.isInteger` does this check. It also returns false for the text `"2"`.
2. **Check for a duplicate.** If `processedIds` already has this id, we already counted this order. The same message came twice, so we ignore it: "Order already counted, ignored". In real life, the same order message can arrive more than once.
3. **Check the stock.** If `qty` is more than `sellable`, we can't send it: "Not enough stock, order refused". The id is not saved, so the same order could be tried again later.
4. **Reserve it.** Otherwise we add `qty` to `reserved`, add the id to `processedIds`, and log "Reserved, all shops updated". All three shop cards read the same `sellable` number, so they all show the new number at once.

**It never changes the old state.** Each step builds a new object with `{ ...state, ... }` and new arrays with `[...old, item]`. This matters because React only re-draws when it gets a new object. It also makes the function easy to test: same input, same output.

## How the demo screen uses it

- The stock and the last successful order live in one `useState` object, so they always change together.
- Buttons use **functional updates**: `setDemo((d) => ...)`. React passes in the newest state, so two very fast clicks both count.
- Order ids (`#1`, `#2`, …) come from a `useRef` counter. The id is made in the click handler, not inside the state update. The counter never goes back to 0, not even after "Start again", so a new order can never look like a duplicate.
- The first render is the same on the server and in the browser: no random numbers and no dates. That avoids hydration warnings.
- The log is inside `aria-live="polite"`, so screen readers read new lines aloud.

## How the fade-up works

- The server HTML has no hiding at all. Without JavaScript, everything is visible.
- After the page loads, `useReveal` looks at each section inside `<main>`. Only sections that are still **below** the screen get the `reveal-hidden` class, so nothing you can see flashes or disappears.
- An `IntersectionObserver` removes the class when the section scrolls into view, and CSS fades it in.
- If the page opens at a link like `/#projects`, that section and everything above it are never hidden.
- The Hero is not inside `<main>`, so it never moves. With "reduce motion" turned on, the hook does nothing.

## Practice questions (no answers)

1. Why does `receiveOrder` return a new object instead of changing the old one, and how would a bug show up if it changed the old one?
2. Why is a refused order's id not saved in `processedIds`, while a successful one is? What could go wrong if we saved it?
3. What problem do functional state updates like `setDemo((d) => ...)` solve, and why must the order id be created outside the updater?
4. What is a hydration warning in Next.js, and what in this demo could have caused one?
5. In the real Dracarys system, `processedIds` can't be an array in the browser. Where would you store it, and what happens if two copies of the same order arrive at the same moment?

## The improved Dracarys page

The page now has 11 parts, in this order: title with three facts, the problem, how one order works, the demo, what it does, how we keep it safe, two problems I worked on, my part and how I work, what I learned, built with, and the buttons. All the text is in `data/dracarys.js`. The bigger sections are small components in `components/dracarys/`:

| File | What it shows |
| --- | --- |
| `DracarysHero.js` | The only `h1`, one line, three facts, and a button that jumps to the demo (`#try-it`). |
| `FeatureCards.js` | "What it does": six cards, each with an icon and up to 3 points. |
| `SafetyPoints.js` | "How we keep it safe": four short points. |
| `CaseStudies.js` | "Two problems I worked on", as Problem / Action / Result. |
| `HowIWork.js` | "My part and how I work": one paragraph and four numbered steps. |

Section backgrounds go gray-800, gray-900, gray-800, and so on. Cards always use the other colour, so a card never disappears into its section.

## Practice questions about the Dracarys page (no answers)

1. You say "safe to repeat: running the same job twice does not change stock twice". How would you make a background job safe to repeat?
2. Why should tools that change data show a preview before saving? What could go wrong without one?
3. Why is a new feature off by default, and how would you turn it on for only one brand first?
4. You direct AI coding agents to write much of the code. How do you check that their work is correct before you deploy it?
5. Each marketplace has different rules and limits. How would you handle a TikTok Shop or Shopee API call that fails halfway through?
