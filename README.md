# Intronic Labs Website

Modern, dark-themed, zero-build static website for **Intronic Labs** — ready for instant hosting on GitHub Pages, Netlify, Cloudflare Pages, or any static host.

## Structure

- `index.html` — Flagship landing page (Home, About Us, Services, Projects, Products, Capabilities, Contact / Quote, Footer)
- `project.html` — Dynamic case-study detail page (`project.html?id=<slug>`)
- `product.html` — Dynamic product specification page (`product.html?id=<slug>`)
- `css/styles.css` — Full design system, dark obsidian/navy palette, electric cyan/blue/indigo accents, responsive breakpoints
- `js/main.js` — Navigation, scroll animations, filters, tabs, copy-email button, and quote form logic
- `js/project-detail.js` & `js/product-detail.js` — Renderers for the detail pages
- `data/projects.js` — Single source of truth for portfolio projects
- `data/products.js` — Single source of truth for proprietary hardware products
- `assets/images/` — Hardware photography, 3D renders, and CAD blueprint SVGs
- `assets/favicon.svg` — Vector circuit favicon

## How to Add a New Project

1. Drop your image (16:9 recommended) into `assets/images/`.
2. Open `data/projects.js` and duplicate an existing object inside `window.INTRONIC_PROJECTS`.
3. Update `id` (URL slug), `title`, `category`, `image`, `gallery`, `summary`, `specs`, `highlights`, and `deliverables`.
4. Save — the homepage grid, category filters, and `project.html?id=<new-id>` update automatically.

## How to Add a New Product

1. Drop your product photo into `assets/images/`.
2. Open `data/products.js` and duplicate an object inside `window.INTRONIC_PRODUCTS`.
3. Update `id`, `sku`, `name`, `tagline`, `status` (`Available`, `Pre-Order`, `Pilot Batch`, or `In Development`), `priceLabel`, `specs`, and `features`.
4. Save — the homepage product grid and `product.html?id=<new-id>` update automatically.

## Connect a Live Contact Form Backend

By default, submitting the Contact / Get a Quote form validates input and opens a pre-formatted email draft to `chiranjeeva8@gmail.com`.

To submit directly in the browser without opening the user's mail client, open `js/main.js` and set:

```js
formEndpoint: "https://formspree.io/f/your-form-id"
```
