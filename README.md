# OptiZenqor Restaurant

Premium branch-based restaurant website and customer ordering web app built with React, TypeScript, Vite, and Tailwind CSS.

This project is designed for a single restaurant brand with multiple branches. It is not a multi-vendor marketplace.

Repository:
`https://github.com/SaburNayem/OptiZenqor_restaurant_frontend`

## Overview

OptiZenqor Restaurant works as both:

1. a premium restaurant brand website
2. a customer-facing food ordering web app

The product model is branch-first:

- one brand
- multiple branches
- branch selection affects menu availability and ordering flow
- customers can browse offers, favorite dishes, track orders, and manage account data

## Tech Stack

- React (SPA)
- React Router
- Vite
- TypeScript
- Tailwind CSS
- React context for mock app state
- Mock-data-first structure with API-ready separation

## Main Features

- Premium landing page with strong restaurant branding
- Branch selector integrated into the header
- Branch-based menu experience
- Menu filters, search, customization, and favorites
- Cart and checkout flow
- Order success and order tracking screens
- Authentication placeholder screens
- Account area with profile, addresses, payment methods, favorites, order history, notifications, settings, and help
- Legal placeholder pages
- Responsive layout for mobile, tablet, and desktop

## Folder Structure

```text
src/
  App.tsx
  main.tsx
  app/
    globals.css
  components/
    account/
    auth/
    branches/
    cart/
    checkout/
    home/
    layout/
    menu/
    offers/
    order/
    providers/
    shared/
  data/
    mock-data.ts
  hooks/
    use-app-state.ts
  lib/
    utils.ts
  types/
    models.ts
```

## Route Map

| Route | Purpose |
|---|---|
| `/` | Landing page |
| `/menu` | Branch-based menu and ordering |
| `/branches` | Branch listing and branch details |
| `/offers` | Coupons, combos, and promotions |
| `/cart` | Cart review and coupon input |
| `/checkout` | Address, payment, and order summary |
| `/order-success` | Successful order confirmation |
| `/track-order` | Order tracking timeline |
| `/login` | Login placeholder |
| `/signup` | Signup placeholder |
| `/forgot-password` | Password recovery placeholder |
| `/verify-otp` | OTP verification placeholder |
| `/account` | Customer account overview |
| `/account/addresses` | Saved addresses |
| `/account/payment-methods` | Saved payment methods |
| `/account/favorites` | Favorite dishes |
| `/account/orders` | Order history and reorder |
| `/account/notifications` | Notifications UI |
| `/account/settings` | Customer settings |
| `/account/help` | Help and support placeholder |
| `/legal/privacy` | Privacy page |
| `/legal/terms` | Terms page |
| `/legal/refund` | Refund policy page |

## Data Model

Shared application types are defined in:

- `src/types/models.ts`

Core models include:

- `Branch`
- `MenuItem`
- `Offer`
- `CartItem`
- `OrderHistoryItem`
- `Address`
- `PaymentMethod`
- `NotificationItem`
- `UserProfile`

Mock data lives in:

- `src/data/mock-data.ts`

This separation makes it easier to replace static data with API responses later.

## State Management

Global app state is handled in:

- `src/components/providers/app-state-provider.tsx`

Main responsibilities:

- selected branch
- favorites
- cart items
- coupon state
- selected address
- selected payment method
- reorder behavior

Access hook:

- `src/hooks/use-app-state.ts`

## Design Notes

The UI direction is intentionally premium and branch-centric:

- elegant color palette
- soft shadows
- rounded cards
- polished CTA buttons
- subtle motion
- app-store quality layout patterns

The site avoids marketplace-style presentation and keeps the restaurant brand identity central.

## Local Development

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

If you are using the same local environment where I started the preview, the current local preview was:

```text
http://127.0.0.1:3000
```

## Production Build

Build the project:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

## Deployment

Recommended deployment target:

- Vercel

Typical deployment flow:

1. Push code to GitHub
2. Import the repository into Vercel
3. Keep framework preset as Vite
4. Deploy

No special environment variables are required for the current mock-data version.

## API Integration Guide

To connect a real backend later, replace mock data access in these layers:

1. `src/data/mock-data.ts`
2. `src/components/providers/app-state-provider.tsx`
3. page-level data loading where needed

Suggested future API domains:

- branches
- menu
- offers
- cart
- checkout
- auth
- profile
- orders
- notifications

## Customization Guide

For brand customization, the main places to update are:

- `src/data/mock-data.ts` for branch names, menu items, offers, testimonials, addresses, and profile data
- `src/app/globals.css` for typography and global appearance
- `tailwind.config.ts` for colors, shadows, animations, and theme tokens
- page and component files under `src/components/` for layout and section changes

## Known Notes

- Authentication pages are UI placeholders only
- Order tracking is mock-driven
- Support and legal pages are placeholders ready for production content
- Current build uses mock local state, not a real database or payment gateway

## Verification

Verified locally with:

```bash
npm run build
```

The production build completed successfully.
