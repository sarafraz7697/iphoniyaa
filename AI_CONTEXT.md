# AI context

Reference for coding agents. Read `AGENTS.md` first: this Next.js version differs from older ones.

## Business requirements

- Sell mobile spare parts in three conditions: new, stock (pulled and tested) and used.
- Buyers must see compatible phone models, condition and availability before buying.
- Purchase must work without registration.
- Persian only, RTL, Toman.
- Out of scope: admin panel, backend, database, real auth, SMS, payment and order management.

## Design system

Tokens live in the `@theme` block of `app/globals.css`.

| Role | Token |
| --- | --- |
| Primary | `brand`, `brand-strong`, `brand-tint` |
| Secondary | `ink`, `ink-soft` |
| Accent (discounts, stars) | `accent`, `accent-strong`, `accent-tint` |
| Surfaces | `canvas`, `surface`, `sunken`, `line` |
| Text | `ink` headings, `text` body, `muted` secondary |
| Status | `success`, `danger` |

- Type: Vazirmatn. Page title `text-2xl font-black`, section `text-xl/2xl font-extrabold`, body 16px.
- Spacing: Tailwind 4px scale. Page width `shell` (80rem). Breakpoints are Tailwind defaults.
- Radii: `sm` chips, `md` controls, `lg` cards, `xl` panels.
- Shadows: `raised` on hover, `overlay` for drawers and popovers only.
- Buttons: primary, accent, dark, outline, ghost; sizes sm, md, lg.
- Motion: 200 to 500ms with `ease-out-soft`, `animate-rise` and `animate-pop`; respect reduced motion.
- Signature details: diamond condition badge and the `blueprint` grid behind part imagery.
- Light theme only.

### Design references

The brief named beautifului.dev, beui.dev, rareui.com, transitions.dev and ui.shadcn.com.
These were researched through web search summaries; the sites themselves were not browsed and
no third-party component code was copied. Primitives here are written from scratch, borrowing
common shadcn-style variants and short CSS transitions. Beautiful UI targets AI agent screens,
so only its restrained card and chip style informed this shop.

## Architectural decisions

- Server Components by default; `"use client"` only for state or browser APIs.
- Cache Components is on: dynamic routes need `generateStaticParams` and a `loading.tsx`;
  wrap `useSearchParams` in `Suspense`; do not call `new Date()` while rendering on the server.
- Next.js keeps visited pages mounted but hidden. Reset transient state (busy flags) yourself.
- Catalog filter state lives in the URL, shown optimistically with `useOptimistic`.
- Stores use `useSyncExternalStore`; the server snapshot is empty. Use `useHydrated` before
  showing anything that depends on browser data.
- Every dropdown is `components/ui/combobox.tsx` (type to search); do not add native `<select>`.
- Native `<dialog>` for drawers. No icon, animation or state libraries.

## SEO rules

- Build every page's metadata with `pageMetadata` (`lib/seo.ts`); private pages pass `index: false`.
- Structured data lives in `lib/structured-data.ts`. No ratings or reviews while they are samples.
- New public routes go into `app/sitemap.ts`; new dynamic routes also into `proxy.ts`.
- Identity and public URL live in `lib/site.ts`.
- `public/og.png` and `app/apple-icon.png` are static images; redraw them if the brand changes.

## Conventions

- Files in kebab-case, named exports, `@/` imports.
- Use logical CSS properties (`start`, `end`, `ps`, `me`), never left or right.
- Format numbers with `lib/format.ts`. Normalize input digits before validating.
- UI text is Persian; code and comments are English.
- `package.json` uses CRLF line endings.

## Component responsibilities

| Folder | Responsibility |
| --- | --- |
| `components/ui` | Buttons, fields, icons, rating, states, toaster |
| `components/layout` | Header, search, mobile menu, footer |
| `components/product` | Card, art, badges, price, gallery, purchase panel |
| `components/catalog` | Filtering, sorting, load more |
| `components/cart`, `components/checkout` | Cart, summary, forms, payment |
| `components/auth`, `components/blog`, `components/reviews`, `components/home` | Feature UI |

## State management

| Store | Key | Holds |
| --- | --- | --- |
| `stores/cart.ts` | `iphoniyaa.cart` | Product ids and quantities (never prices) |
| `stores/order.ts` | `iphoniyaa.order` | Latest pre-invoice and its status |
| `stores/session.ts` | `iphoniyaa.session` | Demo login state |
| `stores/toast.ts` | memory | Current notification |

## Data models

Defined in `types/index.ts`: `Product`, `Category`, `Review`, `Post`, `CartLine`, `Customer`, `Order`.
Mock data is in `data/`. Provinces and cities come from `iran-geo.json` through `data/locations.ts`. Business rules are pure functions in `lib/catalog.ts` and `lib/cart.ts`.

## Service interfaces and integration boundaries

`services/types.ts` defines:

- `PaymentGateway`: `requestPayment`, `verifyPayment`, `getStatus` (Zarinpal)
- `SmsProvider`: `sendOtp`, `verifyOtp`, `notifyOrder`, `notifyPayment` (Kavenegar)

`services/mock.ts` simulates both in the browser; `services/orders.ts` builds the pre-invoice.
Real adapters must run in Route Handlers or Server Functions, and the client must call those.
The notification methods are declared but not called yet: call them from the server.
Toman and Rial differ: check the unit the gateway expects before sending an amount.

## Development instructions

1. `npm ci`, then `npm run dev`.
2. Before committing run `npx next typegen`, `npx tsc --noEmit`, `npm run lint`, `npm run build`.
3. There is no automated test suite yet. Check cart, checkout, payment, OTP and filters by hand.

## Project tree

```
.
├── app/
│   ├── account/
│   │   └── page.tsx
│   ├── blog/
│   │   ├── [slug]/
│   │   │   ├── loading.tsx
│   │   │   └── page.tsx
│   │   ├── category/
│   │   │   └── [slug]/
│   │   │       ├── loading.tsx
│   │   │       └── page.tsx
│   │   └── page.tsx
│   ├── cart/
│   │   └── page.tsx
│   ├── category/
│   │   └── [slug]/
│   │       ├── loading.tsx
│   │       └── page.tsx
│   ├── checkout/
│   │   └── page.tsx
│   ├── fonts/
│   │   ├── OFL.txt
│   │   └── vazirmatn.woff2
│   ├── login/
│   │   └── page.tsx
│   ├── model/
│   │   └── [slug]/
│   │       ├── loading.tsx
│   │       └── page.tsx
│   ├── payment/
│   │   ├── result/
│   │   │   └── page.tsx
│   │   └── page.tsx
│   ├── product/
│   │   └── [slug]/
│   │       ├── loading.tsx
│   │       └── page.tsx
│   ├── products/
│   │   └── page.tsx
│   ├── register/
│   │   └── page.tsx
│   ├── verify/
│   │   └── page.tsx
│   ├── apple-icon.png
│   ├── globals.css
│   ├── icon.svg
│   ├── layout.tsx
│   ├── manifest.ts
│   ├── not-found.tsx
│   ├── page.tsx
│   ├── robots.ts
│   └── sitemap.ts
├── components/
│   ├── auth/
│   │   ├── account-view.tsx
│   │   ├── auth-shell.tsx
│   │   ├── mobile-form.tsx
│   │   └── verify-form.tsx
│   ├── blog/
│   │   ├── blog-list.tsx
│   │   └── post-card.tsx
│   ├── cart/
│   │   ├── add-button.tsx
│   │   ├── cart-view.tsx
│   │   └── order-summary.tsx
│   ├── catalog/
│   │   ├── catalog-fallback.tsx
│   │   ├── catalog.tsx
│   │   └── filter-panel.tsx
│   ├── checkout/
│   │   ├── checkout-form.tsx
│   │   ├── payment-result.tsx
│   │   └── payment-view.tsx
│   ├── home/
│   │   └── hero.tsx
│   ├── layout/
│   │   ├── cart-link.tsx
│   │   ├── footer.tsx
│   │   ├── header.tsx
│   │   ├── logo.tsx
│   │   ├── mobile-menu.tsx
│   │   └── search-box.tsx
│   ├── product/
│   │   ├── badges.tsx
│   │   ├── gallery.tsx
│   │   ├── part-art.tsx
│   │   ├── product-card.tsx
│   │   ├── purchase-panel.tsx
│   │   └── quantity.tsx
│   ├── reviews/
│   │   ├── product-reviews.tsx
│   │   └── review-card.tsx
│   ├── seo/
│   │   └── json-ld.tsx
│   └── ui/
│       ├── button.tsx
│       ├── combobox.tsx
│       ├── field.tsx
│       ├── icon.tsx
│       ├── misc.tsx
│       ├── page-skeleton.tsx
│       ├── rating.tsx
│       └── toaster.tsx
├── data/
│   ├── categories.ts
│   ├── locations.ts
│   ├── models.ts
│   ├── posts.ts
│   ├── products.ts
│   └── reviews.ts
├── lib/
│   ├── cart.ts
│   ├── catalog.ts
│   ├── cn.ts
│   ├── format.ts
│   ├── seo.ts
│   ├── site.ts
│   ├── structured-data.ts
│   ├── text.ts
│   └── validation.ts
├── public/
│   └── og.png
├── services/
│   ├── mock.ts
│   ├── orders.ts
│   └── types.ts
├── stores/
│   ├── cart.ts
│   ├── create-store.ts
│   ├── order.ts
│   ├── session.ts
│   └── toast.ts
├── types/
│   └── index.ts
├── .gitignore
├── AGENTS.md
├── AI_CONTEXT.md
├── README.md
├── eslint.config.mjs
├── iran-geo.json
├── next.config.ts
├── package-lock.json
├── package.json
├── proxy.ts
└── tsconfig.json
```

## Application architecture

```mermaid
graph TD
  Browser --> Proxy["proxy.ts, 404 for unknown addresses"]
  Proxy --> Pages["App Router pages"]
  Pages --> SEO["lib/seo and structured-data"]
  Pages --> UI["Components"]
  Pages --> Data["data/ mock catalog"]
  UI --> Logic["lib/ pure logic"]
  UI --> Stores["stores/"]
  UI --> Mock["services/mock and orders"]
  Logic --> Data
  Stores --> Storage[("localStorage")]
  Mock -. implements .-> Contracts["services/types"]
  Contracts -. future server adapters .-> External["Zarinpal and Kavenegar"]
```

## User shopping flow

```mermaid
flowchart TD
  Home --> Find["Search or category or phone model"]
  Find --> Product
  Product --> Cart
  Cart --> Checkout["Guest checkout and pre-invoice"]
  Checkout --> Payment
  Payment --> Result{"Result"}
  Result -->|success| Done["Order paid, cart cleared"]
  Result -->|failed| Payment
  Result -->|pending| Account["Track in account"]
```

## Component dependency overview

```mermaid
graph LR
  Layout["Root layout"] --> Header
  Layout --> Footer
  Layout --> Toaster
  Header --> SearchBox
  Header --> CartLink
  Header --> MobileMenu
  Catalog --> FilterPanel
  Catalog --> ProductGrid
  ProductGrid --> ProductCard
  ProductCard --> PartArt
  ProductCard --> AddToCartButton
  ProductPage["Product page"] --> Gallery
  ProductPage --> PurchasePanel
  ProductPage --> ProductReviews
  ProductPage --> ProductGrid
  PurchasePanel --> QuantityStepper
  PurchasePanel --> AddToCartButton
  CartView --> OrderSummary
  CartView --> QuantityStepper
  CheckoutForm --> OrderSummary
  PaymentView --> OrderSummary
```
