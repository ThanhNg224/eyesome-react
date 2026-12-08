# Eyesome Storefront

<img src="public/thugGlasses.png" width="72" alt="Eyesome storefront icon">

A React storefront demo for eyewear. It brings product discovery, wishlists, and cart-to-checkout flows into a single app, with MirageJS serving catalog and account data in the browser so most of the experience runs without a separate backend.

## Explore the app

- Browse collections, search the catalog, and filter or sort products.
- Open product details, then save items to a wishlist or add them to a cart.
- Try the demo sign-up and sign-in flow, address entry, checkout, profile, and order views.
- Inspect the mock API through the on-demand `#/mockman` playground.

## Run locally

Use Node.js 20.19+ on Node 20, or Node.js 22.12+.

```sh
npm ci
npm run dev
```

Open the `/eyesome-react/` path at the local URL printed by Vite (port `5173` by default). The catalog, Mirage API, and demo account flows can be explored without connecting a production account.

## Project map

| File | Role |
| --- | --- |
| [`src/index.jsx`](src/index.jsx) | App entry, providers, and hash routing |
| [Public routes](src/routes/publicRoutes.jsx) and [account routes](src/routes/privateRoutes.jsx) | Storefront navigation and account-only views |
| [`src/server.js`](src/server.js) | Browser-side Mirage routes and fixtures |
| [`vite.config.js`](vite.config.js) | Build output and GitHub Pages path prefix |

## Verification and scope

```sh
npm test
npm run build
```

The [catalog regression test](test/filter-products.test.js) checks search, price filtering, and sort order. Vite writes the production build to `build/` and retains the `/eyesome-react/` base path. No live site, real transaction, or production identity provider is verified by these checks. Demo sign-in and checkout are not substitutes for server-side authentication or payment verification.
