# Byzon Store

Byzon is a responsive storefront demo built with React, Vite, Tailwind CSS, and
the DummyJSON products API. It includes product browsing, search and category
filters, product details, and a persistent shopping cart.

## Getting started

1. Install Node.js 20.19+ or 22.12+.
2. Install dependencies with `npm ci`.
3. Copy `.env.example` to `.env` and set `VITE_CLERK_PUBLISHABLE_KEY` to your
   Clerk publishable key.
4. Start the development server with `npm run dev`.

Use `npm run lint` to check the source and `npm run build` to create a
production bundle.

## Integrations

- Product data is provided by [DummyJSON](https://dummyjson.com/).
- Sign-in is provided by Clerk and requires a publishable key.
- The shopping cart is stored in the browser's local storage.
- Online checkout is not connected; the checkout action is intentionally
  unavailable until a payment and order service is configured.
