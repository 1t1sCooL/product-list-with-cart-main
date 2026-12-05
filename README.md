# Frontend Mentor - Product list with cart solution

This is a solution to the [Product list with cart challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/product-list-with-cart-5MmqLVAp_d). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
- [Development](#development)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- Add items to the cart and remove them
- Increase/decrease the number of items in the cart
- See an order confirmation modal when they click "Confirm Order"
- Reset their selections when they click "Start New Order"
- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page

### Screenshot

| Desktop — cart                                  | Desktop — order confirmed                                 |
| ----------------------------------------------- | --------------------------------------------------------- |
| ![Desktop cart](./screenshot-desktop-cart.webp) | ![Desktop confirmation](./screenshot-desktop-confirmed.webp) |

| Mobile — cart                                 | Mobile — order confirmed                                |
| --------------------------------------------- | ------------------------------------------------------- |
| ![Mobile cart](./screenshot-mobile-cart.webp) | ![Mobile confirmation](./screenshot-mobile-confirmed.webp) |

### Links

- Solution URL: [Vercel](https://product-list-with-cart-main-beta-two.vercel.app/)
- Live Site URL: [mmalabugin.ru/ProductListWithCart](https://mmalabugin.ru/ProductListWithCart/)

## My process

### Built with

- **[Hono JSX DOM](https://hono.dev/docs/guides/jsx-dom)** — this challenge's new framework. Hono is known as a server framework, but `hono/jsx/dom` is a ~3 kB client renderer with a React-compatible hook API (`useState`, `useReducer`, `useEffect`, `useRef`, `useId`, `createContext`). No React, no virtual-DOM library on top — the whole app is 12 kB of gzipped JS.
- **Build-time prerender with the same components.** Hono ships two JSX runtimes with one API: `hono/jsx` renders to an HTML string, `hono/jsx/dom` renders to the DOM. Components import from `hono/jsx/dom`; a second Vite build (`--ssr`) aliases it to `hono/jsx`, renders `<App />` to a string and injects it into `dist/index.html`. The page — photos, prices, the empty cart — is visible before any JavaScript runs; on load `render()` swaps it for the live tree in one `replaceChildren()` call.
- **FSD.**
  - `shared` — money helpers (integer cents + `Intl.NumberFormat`), `cx`, `useKeepFocus`, `useModalDialog`, inline SVG icons (`currentColor`, so hover colours come from CSS), `PrimaryButton`, test utilities
  - `entities/product` — `data.json` parsed into products (ids from file names, prices in cents, image URLs from `import.meta.glob`), `ProductCard` with `<picture>` for mobile / tablet / desktop crops
  - `entities/cart` — a pure reducer with selectors, `CartProvider` / `useCart`, `CartLineInfo`, `CartTotal`
  - `features` — `add-to-cart` (button ⇄ quantity stepper), `remove-from-cart`
  - `widgets` — `product-list`, `cart`, `order-confirmation`, `site-footer`
  - `pages/desserts` (with the `useOrderFlow` model), `app` (styles, client entry, prerender entry)
- **Native `<dialog>`** opened with `showModal()`: focus trap, Esc, `::backdrop` and an inert page for free. Any close — the button or Esc — starts a new order, so there is a single code path.
- **Accessibility.** Buttons are named per product (“Add Classic Tiramisu to cart”, “Increase Classic Tiramisu quantity”, “Remove … from cart”); the quantity is an `<output>` live region; screen readers hear “4x quantity, at $7.00 each, subtotal $28.00” instead of “@”. Focus never falls to `<body>`: when “Add to Cart” turns into the stepper it moves to “+”, back to “Add to Cart” at zero, to the next line after removing one from the cart, and to the page heading after “Start New Order”.
- **Performance.** ~38 kB gzipped for HTML + CSS + JS + font. Red Hat Text is subset to Latin‑1, pinned to `wght` 400–700 and shipped as one 21 kB variable woff2 with `preload` + `font-display: optional`. Product photos are WebP (−23 % vs. the JPGs), only the first one has `fetchpriority="high"`, the first row loads eagerly and the rest lazily; hashed assets are cached as immutable in nginx and on Vercel.
- Desktop-first CSS with `em` media queries, logical properties, `rem` sizes, motion only inside `@media (prefers-reduced-motion: no-preference)`.
- **Tests:** Vitest 5 in three projects — `unit` (node: reducer, selectors, parsing, money, prerender injection), `components` (happy-dom + Testing Library + user-event: every component, focus handling, the dialog, an integration test of the whole order flow and a keyboard-only test) and `prerender` (node, server JSX runtime: the generated HTML). 110 tests, plus ESLint and `tsc --noEmit`.

### What I learned

- **One component tree, two runtimes.** `hono/jsx` hooks have server fallbacks (`useState` returns the initial value, effects are no-ops) and `createContext` carries a DOM renderer for the client, so swapping the runtime with a Vite alias (`^hono/jsx/dom$` → `hono/jsx`) is all prerendering needs. Event handlers and `ref` are simply dropped from the HTML string.
- **Hono's diff reuses nodes.** A conditional that renders `<button>` in both branches keeps the same element, so focus survives. The “Add to Cart” → stepper swap replaces a `<button>` with a `<div>` — that one really loses focus, which is why `useKeepFocus` exists.
- **`String.replace` with prices.** Injecting the prerendered HTML with a replacement *string* would turn `$&` / `$'` into regex substitutions — a replacer function keeps every `$` literal (`$46.50`).
- **Money in cents.** `7.00 × 4 + 6.50 × 2 + 5.50` is exact only if prices are integers; the UI formats cents with `Intl.NumberFormat`.
- **Pixel matching by measurement.** Element edges and text rows were measured in the JPG designs and in Playwright screenshots with Pillow; the product grid and text match to the pixel, the cart within ±1 px (cart lines needed a 19 px line height instead of 21 px to hit the design's 78.5 px rhythm).

### Continued development

- Persist the cart in `localStorage` and restore it on load.
- Swap the prerendered page for an island-style hydration once `hono/jsx/dom` supports hydrating existing markup.

### Useful resources

- [Hono: Client Components (`hono/jsx/dom`)](https://hono.dev/docs/guides/jsx-dom) and [JSX](https://hono.dev/docs/guides/jsx).
- [Vite: Server-Side Rendering](https://vite.dev/guide/ssr).
- [MDN: `<dialog>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/dialog).
- [Feature-Sliced Design](https://feature-sliced.design/).

## Development

```bash
npm install
npm run dev          # Vite dev server
npm test             # vitest: unit + components + prerender
npm run lint         # eslint
npm run typecheck    # tsc --noEmit
npm run build        # client build + SSR build + prerender → dist/
```

Deploy convention: `main` targets **Vercel** (`base` commented out in `vite.config.ts`). The `deploy` branch sets `base: '/ProductListWithCart/'`; Jenkins builds that branch into an nginx image (Docker Hub `1t1scool/product-list-with-cart-main`) and Kubernetes serves it at `mmalabugin.ru/ProductListWithCart/`.

## Author

- Website - [mmalabugin.ru](https://mmalabugin.ru/)
- Frontend Mentor - [@1t1sCooL](https://www.frontendmentor.io/profile/1t1sCooL)
- Twitter - [@vi_el_mar](https://www.twitter.com/vi_el_mar)
- Telegram - [@ItIsCooL](https://t.me/ItIsCooL)
