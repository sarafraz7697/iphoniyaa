# آیفونیا (Iphoniyaa)

A Persian, right-to-left storefront for new, stock and used mobile phone spare parts.
Frontend only: products, reviews, SMS and payment are mock data or simulations.

## Technology stack

- Next.js 16.5 (App Router, Turbopack, Cache Components)
- React 19, TypeScript (strict)
- Tailwind CSS 4, with design tokens in `app/globals.css`
- Vazirmatn variable font, self-hosted (`app/fonts`, SIL OFL licence)

## Location data

`iran-geo.json` in the project root holds provinces and cities as
`[{ "province": "…", "cities": ["…"] }]`. The build fails without it, so keep it committed.
`data/locations.ts` sorts it for the checkout dropdowns.

## Installation

```bash
npm ci
```

Node.js 20.9 or newer is required.

## Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Development server on http://localhost:3000 |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |
| `npx next typegen && npx tsc --noEmit` | Type check |

## Environment variables

Set `NEXT_PUBLIC_SITE_URL` to the real origin (for example `https://your-domain.ir`) **before
`npm run build`**. Canonical links, the sitemap, robots.txt and share tags are built from it,
and without it they point to `http://localhost:3000`.

Planned server-only variables (never prefix these with `NEXT_PUBLIC_`):

| Variable | Used for |
| --- | --- |
| `ZARINPAL_MERCHANT_ID` | Payment request and verification |
| `KAVENEGAR_API_KEY` | OTP and notification SMS |
| `SESSION_SECRET` | Signing the session cookie |

## Features

- Live search that treats Arabic and Persian letters and digits alike
- Filters (condition, brand, compatible model, price, stock) kept in the URL, sorting, load more
- Cart saved in the browser, quantities limited by stock, guest checkout
- Form validation that accepts Persian digits
- Searchable dropdowns everywhere, including province and city at checkout
- Simulated payment with success, failure and pending results
- Mobile and OTP screens with a resend countdown (demo code `12345`)
- Reviews with star rating, blog with categories
- Persian numbers, Toman prices, responsive from 320px

## Pages

| Route | Page |
| --- | --- |
| `/` | Home |
| `/products`, `/category/[slug]` | Catalog |
| `/product/[slug]` | Product details and reviews |
| `/model/[slug]` | Parts for one phone model |
| `/cart`, `/checkout` | Cart, customer details and pre-invoice |
| `/payment`, `/payment/result` | Payment selection and result |
| `/login`, `/register`, `/verify`, `/account` | Authentication and account |
| `/blog`, `/blog/[slug]`, `/blog/category/[slug]` | Blog |

## Architecture overview

Pages are Server Components that read mock data. Interactive parts are Client Components.
Cart, order and session live in small `localStorage` stores. External services sit behind
the interfaces in `services/types.ts`. Diagrams and the project tree are in `AI_CONTEXT.md`.

## Before going live

- [ ] Replace the illustrations (`components/product/part-art.tsx`) with real product photos.
- [ ] Replace the mock catalog, stock, warranty wording and sample reviews.
- [ ] Add the real phone number, address, terms, return policy and legal trust seals.
- [ ] Move prices, stock and order creation to a server and recalculate totals there.
- [ ] Implement Zarinpal request and verify on the server. Never trust the `status` query.
- [ ] Implement Kavenegar OTP on the server with rate limits, expiry and attempt limits.
- [ ] Replace the demo session with an HTTP-only cookie.
- [ ] Define real shipping rates (`shippingCost` in `lib/cart.ts` is a placeholder).

## SEO

- Per-page title, description, canonical, Open Graph and Twitter tags (`lib/seo.ts`)
- `sitemap.xml`, `robots.txt`, web manifest, icons and share image (`public/og.png`)
- `noindex` on cart, checkout, payment, account and sign-in pages
- Structured data: store, website, breadcrumbs, products (price in Rial) and articles
- Product links in the server HTML, phone model landing pages, real 404 status (`proxy.ts`)

After launch:

- [ ] Add real product photos, then add `image` to `productData` and to each product's share image.
      Product rich results need a real image.
- [ ] Register the domain in Google Search Console and submit `/sitemap.xml`.
- [ ] Check pages with the Rich Results Test.
- [ ] Add ratings to structured data only when the reviews are real.
- [ ] Write unique descriptions for each product, category and model.

## Known limitations

- Submitted reviews are kept in memory only.
- `proxy.ts` lists the known addresses from the mock data; with a real catalog, look them up there.
